import { pool } from "../../config/db";
import { User } from "./users.entity";

// Busca um usuário pelo e-mail
export async function findByEmail(
  email: string
): Promise<User | null> {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return toEntity(row);
}

// Busca um usuário pelo ID
export async function findById(
  id: number
): Promise<User | null> {
  const result = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [id]
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return toEntity(row);
}

// Atualiza a meta diária de hidratação
export async function updateHydrationGoal(
  userId: number,
  goalMl: number
): Promise<User | null> {
  const result = await pool.query(
    `UPDATE users
     SET hydration_goal_ml = $1
     WHERE id = $2
     RETURNING *`,
    [goalMl, userId]
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return toEntity(row);
}


// Atualiza os dados básicos do perfil
export async function updateProfile(
  userId: number,
  name: string,
  weightKg: number,
  heightCm: number
): Promise<User | null> {
  const result = await pool.query(
    `UPDATE users
     SET name = $1,
         weight_kg = $2,
         height_cm = $3
     WHERE id = $4
     RETURNING *`,
    [name, weightKg, heightCm, userId]
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return toEntity(row);
}


// Atualiza a foto de perfil
export async function updateProfileImage(
  userId: number,
  image: Buffer
): Promise<boolean> {
  const result = await pool.query(
    `UPDATE users
     SET profile_image = $1
     WHERE id = $2`,
    [image, userId]
  );

  return (result.rowCount ?? 0) > 0;
}

export async function findProfileImage(
  userId: number
): Promise<Buffer | null> {
  const result = await pool.query(
    `SELECT profile_image
     FROM users
     WHERE id = $1`,
    [userId]
  );

  const row = result.rows[0];

  if (!row || !row.profile_image) {
    return null;
  }

  return row.profile_image;
}



// Cadastra um novo usuário
export async function save(
  name: string,
  email: string,
  passwordHash: string,
  weightKg: number,
  heightCm: number
): Promise<User> {
  const result = await pool.query(
    `INSERT INTO users
      (name, email, password, weight_kg, height_cm)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, email, passwordHash, weightKg, heightCm]
  );

  return toEntity(result.rows[0]);
}

// Converte os dados do banco em um objeto User
function toEntity(row: any): User {
  return new User(
    row.id,
    row.name,
    row.email,
    row.password,
    Number(row.weight_kg),
    row.height_cm,
    row.profile_image,
    row.created_at,
    row.hydration_goal_ml === null
      ? null
      : Number(row.hydration_goal_ml)
  );
}

import { pool } from "../../config/db";
import { Hydration } from "./hydration.entity";

// Converte o resultado do banco em um objeto Hydration

function toEntity(row: any): Hydration {
  const date = row.date instanceof Date
    ? [
        row.date.getFullYear(),
        String(row.date.getMonth() + 1).padStart(2, "0"),
        String(row.date.getDate()).padStart(2, "0")
      ].join("-")
    : row.date;

  return new Hydration(
    row.id,
    row.user_id,
    date,
    row.amount_ml,
    row.consumed_at
  );
}


// Lista os registros de hidratação de um usuário
export async function findAll(userId: number): Promise<Hydration[]> {
  const result = await pool.query(
    `SELECT * FROM hydration
     WHERE user_id = $1
     ORDER BY date DESC, consumed_at DESC`,
    [userId]
  );

  return result.rows.map(toEntity);
}

// Busca um registro específico pertencente ao usuário
export async function findById(
  id: number,
  userId: number
): Promise<Hydration | null> {
  const result = await pool.query(
    `SELECT * FROM hydration
     WHERE id = $1 AND user_id = $2`,
    [id, userId]
  );

  return result.rows.length ? toEntity(result.rows[0]) : null;
}

// Registra um novo consumo de água
export async function save(
  userId: number,
  date: string,
  amountMl: number
): Promise<Hydration> {
  const result = await pool.query(
    `INSERT INTO hydration (user_id, date, amount_ml)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [userId, date, amountMl]
  );

  return toEntity(result.rows[0]);
}

// Atualiza um registro de hidratação
export async function update(
  id: number,
  userId: number,
  date: string,
  amountMl: number
): Promise<Hydration | null> {
  const result = await pool.query(
    `UPDATE hydration
     SET date = $1, amount_ml = $2
     WHERE id = $3 AND user_id = $4
     RETURNING *`,
    [date, amountMl, id, userId]
  );

  return result.rows.length ? toEntity(result.rows[0]) : null;
}

// Exclui um registro de hidratação
export async function remove(
  id: number,
  userId: number
): Promise<boolean> {
  const result = await pool.query(
    `DELETE FROM hydration
     WHERE id = $1 AND user_id = $2`,
    [id, userId]
  );

  return (result.rowCount ?? 0) > 0;
}

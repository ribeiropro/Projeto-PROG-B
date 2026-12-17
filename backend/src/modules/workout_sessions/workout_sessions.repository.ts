import { pool } from "../../config/db";
import { WorkoutSession } from "./workout_sessions.entity";

// Converte o resultado do banco em um objeto WorkoutSession
function toEntity(row: any): WorkoutSession {
  return new WorkoutSession(
    row.id,
    row.workout_day_id,
    row.started_at,
    row.finished_at,
    row.workout_title ?? null,
    row.workout_day_name ?? null
  );
}

// Lista as sessões de treino de um usuário
export async function findAll(userId: number): Promise<WorkoutSession[]> {
  const result = await pool.query(
    `SELECT
     ws.*,
     w.title AS workout_title,
     wd.name AS workout_day_name
   FROM workout_sessions ws
   JOIN workout_days wd ON wd.id = ws.workout_day_id
   JOIN workouts w ON w.id = wd.workout_id
   WHERE w.user_id = $1
   ORDER BY ws.started_at DESC`,
    [userId]
  );

  return result.rows.map(toEntity);
}

// Busca uma sessão específica pertencente ao usuário
export async function findById(
  id: number,
  userId: number
): Promise<WorkoutSession | null> {
  const result = await pool.query(
    `SELECT ws.*
     FROM workout_sessions ws
     JOIN workout_days wd ON wd.id = ws.workout_day_id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE ws.id = $1 AND w.user_id = $2`,
    [id, userId]
  );

  return result.rows.length ? toEntity(result.rows[0]) : null;
}

// Verifica se um dia de treino pertence ao usuário
export async function dayBelongsToUser(
  workoutDayId: number,
  userId: number
): Promise<boolean> {
  const result = await pool.query(
    `SELECT wd.id
     FROM workout_days wd
     JOIN workouts w ON w.id = wd.workout_id
     WHERE wd.id = $1 AND w.user_id = $2`,
    [workoutDayId, userId]
  );

  return result.rows.length > 0;
}

// Cria uma nova sessão
export async function save(
  workoutDayId: number
): Promise<WorkoutSession> {
  const result = await pool.query(
    `INSERT INTO workout_sessions (workout_day_id)
     VALUES ($1)
     RETURNING *`,
    [workoutDayId]
  );

  return toEntity(result.rows[0]);
}

// Finaliza uma sessão de treino
export async function finish(
  id: number,
  userId: number
): Promise<WorkoutSession | null> {
  const result = await pool.query(
    `UPDATE workout_sessions ws
     SET finished_at = NOW()
     FROM workout_days wd
     JOIN workouts w ON w.id = wd.workout_id
     WHERE ws.workout_day_id = wd.id
       AND ws.id = $1
       AND w.user_id = $2
       AND ws.finished_at IS NULL
     RETURNING ws.*`,
    [id, userId]
  );

  return result.rows.length ? toEntity(result.rows[0]) : null;
}

// Exclui uma sessão de treino
export async function remove(
  id: number,
  userId: number
): Promise<boolean> {
  const result = await pool.query(
    `DELETE FROM workout_sessions ws
     USING workout_days wd, workouts w
     WHERE ws.workout_day_id = wd.id
       AND wd.workout_id = w.id
       AND ws.id = $1
       AND w.user_id = $2`,
    [id, userId]
  );

  return (result.rowCount ?? 0) > 0;
}

import { pool } from "../../config/db";
import { SessionSet } from "./session_sets.entity";

// Converte o resultado do banco em um objeto SessionSet
function toEntity(row: any): SessionSet {
  return new SessionSet(
    row.id,
    row.session_id,
    row.workout_exercise_id,
    row.set_number,
    row.reps_done,
    row.loads_used === null ? null : Number(row.loads_used),
    row.completed_at
  );
}

// Lista as séries de uma sessão
export async function findAll(sessionId: number, userId: number): Promise<SessionSet[]> {
  const result = await pool.query(
    `SELECT ss.*
     FROM session_sets ss
     JOIN workout_sessions ws ON ws.id = ss.session_id
     JOIN workout_days wd ON wd.id = ws.workout_day_id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE ss.session_id = $1
       AND w.user_id = $2
     ORDER BY ss.set_number ASC`,
    [sessionId, userId]
  );

  return result.rows.map(toEntity);
}

// Busca uma série específica
export async function findById(id: number, userId: number): Promise<SessionSet | null> {
  const result = await pool.query(
    `SELECT ss.*
     FROM session_sets ss
     JOIN workout_sessions ws ON ws.id = ss.session_id
     JOIN workout_days wd ON wd.id = ws.workout_day_id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE ss.id = $1
       AND w.user_id = $2`,
    [id, userId]
  );

  return result.rows.length ? toEntity(result.rows[0]) : null;
}

// Verifica se a sessão pertence ao usuário
export async function sessionBelongsToUser(sessionId: number, userId: number): Promise<boolean> {
  const result = await pool.query(
    `SELECT ws.id
     FROM workout_sessions ws
     JOIN workout_days wd ON wd.id = ws.workout_day_id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE ws.id = $1
       AND w.user_id = $2`,
    [sessionId, userId]
  );

  return result.rows.length > 0;
}

// Verifica se o exercício configurado pertence ao usuário
export async function exerciseBelongsToUser(
  workoutExerciseId: number,
  userId: number
): Promise<boolean> {
  const result = await pool.query(
    `SELECT we.id
     FROM workout_exercises we
     JOIN workout_days wd ON wd.id = we.workout_day_id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE we.id = $1
       AND w.user_id = $2`,
    [workoutExerciseId, userId]
  );

  return result.rows.length > 0;
}


// Verifica se o exercício pertence ao mesmo dia de treino da sessão
export async function exerciseBelongsToSession(
  workoutExerciseId: number,
  sessionId: number,
  userId: number
): Promise<boolean> {
  const result = await pool.query(
    `SELECT we.id
     FROM workout_exercises we
     JOIN workout_days wd ON wd.id = we.workout_day_id
     JOIN workout_sessions ws ON ws.workout_day_id = wd.id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE we.id = $1
       AND ws.id = $2
       AND w.user_id = $3`,
    [workoutExerciseId, sessionId, userId]
  );

  return result.rows.length > 0;
}


// Salva uma série executada
export async function save(
  data: {
    session_id: number;
    workout_exercise_id: number;
    set_number: number;
    reps_done: number;
    loads_used?: number | null;
  }
): Promise<SessionSet> {
  const result = await pool.query(
    `INSERT INTO session_sets (
       session_id,
       workout_exercise_id,
       set_number,
       reps_done,
       loads_used
     )
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      data.session_id,
      data.workout_exercise_id,
      data.set_number,
      data.reps_done,
      data.loads_used ?? null
    ]
  );

  return toEntity(result.rows[0]);
}

// Atualiza os dados de uma série
export async function update(
  id: number,
  userId: number,
  data: {
    reps_done: number;
    loads_used: number | null;
  }
): Promise<SessionSet | null> {
  const result = await pool.query(
    `UPDATE session_sets ss
     SET reps_done = $1,
         loads_used = $2
     FROM workout_sessions ws
     JOIN workout_days wd ON wd.id = ws.workout_day_id
     JOIN workouts w ON w.id = wd.workout_id
     WHERE ss.session_id = ws.id
       AND ss.id = $3
       AND w.user_id = $4
     RETURNING ss.*`,
    [data.reps_done, data.loads_used, id, userId]
  );

  return result.rows.length ? toEntity(result.rows[0]) : null;
}

// Exclui uma série
export async function remove(id: number, userId: number): Promise<boolean> {
  const result = await pool.query(
    `DELETE FROM session_sets ss
     USING workout_sessions ws,
           workout_days wd,
           workouts w
     WHERE ss.session_id = ws.id
       AND ws.workout_day_id = wd.id
       AND wd.workout_id = w.id
       AND ss.id = $1
       AND w.user_id = $2`,
    [id, userId]
  );

  return (result.rowCount ?? 0) > 0;
}

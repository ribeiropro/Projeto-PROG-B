import * as repository from "./session_sets.repository";
import {
  CreateSessionSetDTO,
  UpdateSessionSetDTO,
  SessionSet
} from "./session_sets.entity";
import { AppError } from "../../errors/AppError";

// Lista as séries de uma sessão
export async function findAll(
  sessionId: number,
  userId: number
): Promise<SessionSet[]> {
  if (!Number.isInteger(sessionId) || sessionId <= 0) {
    throw new AppError("ID da sessão inválido.", 400, "INVALID_SESSION_ID");
  }

  const belongsToUser = await repository.sessionBelongsToUser(sessionId, userId);

  if (!belongsToUser) {
    throw new AppError("Sessão não encontrada.", 404, "SESSION_NOT_FOUND");
  }

  return repository.findAll(sessionId, userId);
}

// Busca uma série pelo ID
export async function findById(
  id: number,
  userId: number
): Promise<SessionSet> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da série inválido.", 400, "INVALID_SESSION_SET_ID");
  }

  const sessionSet = await repository.findById(id, userId);

  if (!sessionSet) {
    throw new AppError("Série não encontrada.", 404, "SESSION_SET_NOT_FOUND");
  }

  return sessionSet;
}

// Cria uma série executada
export async function create(
  userId: number,
  data: CreateSessionSetDTO
): Promise<SessionSet> {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Usuário inválido.", 401, "INVALID_USER");
  }

  if (
    !Number.isInteger(data.session_id) ||
    data.session_id <= 0
  ) {
    throw new AppError("ID da sessão inválido.", 400, "INVALID_SESSION_ID");
  }

  if (
    !Number.isInteger(data.workout_exercise_id) ||
    data.workout_exercise_id <= 0
  ) {
    throw new AppError("ID do exercício inválido.", 400, "INVALID_WORKOUT_EXERCISE_ID");
  }

  if (!Number.isInteger(data.set_number) || data.set_number <= 0) {
    throw new AppError("Número da série inválido.", 400, "INVALID_SET_NUMBER");
  }

  if (!Number.isInteger(data.reps_done) || data.reps_done <= 0) {
    throw new AppError("Quantidade de repetições inválida.", 400, "INVALID_REPS");
  }

  if (
    data.loads_used !== undefined &&
    data.loads_used !== null &&
    (typeof data.loads_used !== "number" ||
      !Number.isFinite(data.loads_used) ||
      data.loads_used < 0)
  ) {
    throw new AppError("Carga inválida.", 400, "INVALID_LOAD");
  }

  const session = await repository.sessionBelongsToUser(
    data.session_id,
    userId
  );

  if (!session) {
    throw new AppError("Sessão não encontrada.", 404, "SESSION_NOT_FOUND");
  }

  const exercise = await repository.exerciseBelongsToSession(
    data.workout_exercise_id,
    data.session_id,
    userId
  );

  if (!exercise) {
    throw new AppError(
        "O exercício não pertence ao dia de treino desta sessão.", 400, "EXERCISE_NOT_IN_SESSION");
  }

  const sessionSetData = {
    session_id: data.session_id,
    workout_exercise_id: data.workout_exercise_id,
    set_number: data.set_number,
    reps_done: data.reps_done,
    loads_used: data.loads_used ?? null
  };

  return repository.save(sessionSetData);
}

// Atualiza uma série
export async function update(
  id: number,
  userId: number,
  data: UpdateSessionSetDTO
): Promise<SessionSet> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da série inválido.", 400, "INVALID_SESSION_SET_ID");
  }

  const current = await findById(id, userId);

  const reps = data.reps_done ?? current.reps_done;
  const load = data.loads_used !== undefined
    ? data.loads_used
    : current.loads_used;

  if (!Number.isInteger(reps) || reps <= 0) {
    throw new AppError("Quantidade de repetições inválida.", 400, "INVALID_REPS");
  }

  if (
    load !== null &&
    (typeof load !== "number" || !Number.isFinite(load) || load < 0)
  ) {
    throw new AppError("Carga inválida.", 400, "INVALID_LOAD");
  }

  const updated = await repository.update(id, userId, {
    reps_done: reps,
    loads_used: load
  });

  if (!updated) {
    throw new AppError("Não foi possível atualizar a série.", 404, "SESSION_SET_NOT_FOUND");
  }

  return updated;
}

// Exclui uma série
export async function remove(id: number, userId: number): Promise<void> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da série inválido.", 400, "INVALID_SESSION_SET_ID");
  }

  const deleted = await repository.remove(id, userId);

  if (!deleted) {
    throw new AppError("Série não encontrada.", 404, "SESSION_SET_NOT_FOUND");
  }
}

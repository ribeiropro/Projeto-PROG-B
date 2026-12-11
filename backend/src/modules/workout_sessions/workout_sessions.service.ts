import * as repository from "./workout_sessions.repository";
import { CreateWorkoutSessionDTO, WorkoutSession } from "./workout_sessions.entity";
import { AppError } from "../../errors/AppError";

// Lista as sessões de treino do usuário
export async function findAll(userId: number): Promise<WorkoutSession[]> {
  return repository.findAll(userId);
}

// Busca uma sessão específica
export async function findById(
  id: number,
  userId: number
): Promise<WorkoutSession> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID inválido.", 400, "INVALID_ID");
  }

  const session = await repository.findById(id, userId);

  if (!session) {
    throw new AppError(
      "Sessão de treino não encontrada.",
      404,
      "WORKOUT_SESSION_NOT_FOUND"
    );
  }

  return session;
}

// Cria uma nova sessão de treino
export async function create(
  userId: number,
  data: CreateWorkoutSessionDTO
): Promise<WorkoutSession> {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Usuário inválido.", 400, "INVALID_USER");
  }

  if (
    !Number.isInteger(data.workout_day_id) ||
    data.workout_day_id <= 0
  ) {
    throw new AppError(
      "ID do dia de treino inválido.",
      400,
      "INVALID_WORKOUT_DAY"
    );
  }

  const belongsToUser = await repository.dayBelongsToUser(
    data.workout_day_id,
    userId
  );

  if (!belongsToUser) {
    throw new AppError(
      "Dia de treino não encontrado.",
      404,
      "WORKOUT_DAY_NOT_FOUND"
    );
  }

  return repository.save(data.workout_day_id);
}

// Finaliza uma sessão de treino
export async function finish(
  id: number,
  userId: number
): Promise<WorkoutSession> {
  const session = await findById(id, userId);

  if (session.finished_at !== null) {
    throw new AppError(
      "Esta sessão já foi finalizada.",
      409,
      "SESSION_ALREADY_FINISHED"
    );
  }

  const finished = await repository.finish(id, userId);

  if (!finished) {
    throw new AppError(
      "Não foi possível finalizar a sessão.",
      409,
      "SESSION_FINISH_ERROR"
    );
  }

  return finished;
}

// Exclui uma sessão de treino
export async function remove(id: number, userId: number): Promise<void> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID inválido.", 400, "INVALID_ID");
  }

  const removed = await repository.remove(id, userId);

  if (!removed) {
    throw new AppError(
      "Sessão de treino não encontrada.",
      404,
      "WORKOUT_SESSION_NOT_FOUND"
    );
  }
}

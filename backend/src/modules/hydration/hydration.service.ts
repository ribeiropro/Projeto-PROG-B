import * as repository from "./hydration.repository";
import {
  CreateHydrationDTO,
  UpdateHydrationDTO,
  Hydration
} from "./hydration.entity";
import { AppError } from "../../errors/AppError";

// Lista os registros de hidratação
export async function findAll(userId: number): Promise<Hydration[]> {
  return repository.findAll(userId);
}

// Busca um registro específico
export async function findById(
  id: number,
  userId: number
): Promise<Hydration> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID inválido.", 400, "INVALID_ID");
  }

  const hydration = await repository.findById(id, userId);

  if (!hydration) {
    throw new AppError(
      "Registro de hidratação não encontrado.",
      404,
      "HYDRATION_NOT_FOUND"
    );
  }

  return hydration;
}

// Valida os dados de criação
export async function create(
  userId: number,
  data: CreateHydrationDTO
): Promise<Hydration> {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Usuário inválido.", 400, "INVALID_USER");
  }

  if (
    !Number.isInteger(data.amount_ml) ||
    data.amount_ml <= 0
  ) {
    throw new AppError(
      "A quantidade de água deve ser um número inteiro positivo.",
      400,
      "INVALID_AMOUNT"
    );
  }

  if (
    typeof data.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    !isValidDate(data.date)
  ) {
    throw new AppError(
      "Data inválida. Utilize o formato YYYY-MM-DD.",
      400,
      "INVALID_DATE"
    );
  }

  return repository.save(userId, data.date, data.amount_ml);
}

// Atualiza um registro existente
export async function update(
  id: number,
  userId: number,
  data: UpdateHydrationDTO
): Promise<Hydration> {
  const current = await findById(id, userId);

  const date = data.date ?? current.date;
  const amountMl = data.amount_ml ?? current.amount_ml;

  if (
    !Number.isInteger(amountMl) ||
    amountMl <= 0
  ) {
    throw new AppError(
      "A quantidade de água deve ser um número inteiro positivo.",
      400,
      "INVALID_AMOUNT"
    );
  }

  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !isValidDate(date)
  ) {
    throw new AppError(
      "Data inválida. Utilize o formato YYYY-MM-DD.",
      400,
      "INVALID_DATE"
    );
  }

  const updated = await repository.update(
    id,
    userId,
    date,
    amountMl
  );

  if (!updated) {
    throw new AppError(
      "Registro de hidratação não encontrado.",
      404,
      "HYDRATION_NOT_FOUND"
    );
  }

  return updated;
}

// Exclui um registro
export async function remove(id: number, userId: number): Promise<void> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID inválido.", 400, "INVALID_ID");
  }

  const removed = await repository.remove(id, userId);

  if (!removed) {
    throw new AppError(
      "Registro de hidratação não encontrado.",
      404,
      "HYDRATION_NOT_FOUND"
    );
  }
}

// Verifica se a data realmente existe
function isValidDate(date: string): boolean {
  const [year, month, day] = date.split("-").map(Number);

  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

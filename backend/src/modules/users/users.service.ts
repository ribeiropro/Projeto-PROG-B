import bcrypt from "bcrypt";

import { CreateUserDTO } from "./users.entity";
import * as usersRepository from "./users.repository";
import { AppError } from "../../errors/AppError";

// Cadastra um novo usuário
export async function register(data: CreateUserDTO) {
  const { name, email, password, weight_kg, height_cm } = data;

  // Verifica os campos obrigatórios
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password ||
    typeof weight_kg !== "number" ||
    !Number.isFinite(weight_kg) ||
    typeof height_cm !== "number" ||
    !Number.isFinite(height_cm)
  ) {
    throw new AppError(
      "Preencha todos os campos corretamente.",
      400,
      "INVALID_DATA"
    );
  }

  if (weight_kg <= 0 || height_cm <= 0) {
    throw new AppError(
      "Peso e altura devem ser maiores que zero.",
      400,
      "INVALID_DATA"
    );
  }

  // Normaliza o e-mail
  const normalizedEmail = email.trim().toLowerCase();

  // Verifica se o e-mail já está cadastrado
  const existingUser = await usersRepository.findByEmail(
    normalizedEmail
  );

  if (existingUser) {
    throw new AppError(
      "Este e-mail já está cadastrado.",
      409,
      "EMAIL_ALREADY_EXISTS"
    );
  }

  // Protege a senha antes de salvar
  const passwordHash = await bcrypt.hash(password, 10);

  // Salva o usuário no banco
  const user = await usersRepository.save(
    name.trim(),
    normalizedEmail,
    passwordHash,
    weight_kg,
    height_cm
  );

  // Retorna apenas os dados públicos do usuário
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    weight_kg: user.weight_kg,
    height_cm: user.height_cm,
    created_at: user.created_at,
  };
}

// Busca um usuário pelo ID
export async function findById(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(
      "ID de usuário inválido.",
      400,
      "INVALID_USER_ID"
    );
  }

  const user = await usersRepository.findById(id);

  if (!user) {
    throw new AppError(
      "Usuário não encontrado.",
      404,
      "USER_NOT_FOUND"
    );
  }

  // Retorna apenas os dados públicos do usuário
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    weight_kg: user.weight_kg,
    height_cm: user.height_cm,
    created_at: user.created_at,
    hydration_goal_ml: user.hydration_goal_ml,
  };
}

// Atualiza a meta diária de hidratação
export async function updateHydrationGoal(
  userId: number,
  goalMl: number
) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError(
      "ID de usuário inválido.",
      400,
      "INVALID_USER_ID"
    );
  }

  if (!Number.isInteger(goalMl) || goalMl <= 0) {
    throw new AppError(
      "A meta deve ser um número inteiro maior que zero.",
      400,
      "INVALID_HYDRATION_GOAL"
    );
  }

  const user = await usersRepository.updateHydrationGoal(
    userId,
    goalMl
  );

  if (!user) {
    throw new AppError(
      "Usuário não encontrado.",
      404,
      "USER_NOT_FOUND"
    );
  }

  return {
    hydration_goal_ml: user.hydration_goal_ml,
  };
}


 // Atualiza os dados básicos do perfil
export async function updateProfile(
  userId: number,
  data: {
    name: string;
    weight_kg: number;
    height_cm: number;
  }
) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError(
      "ID de usuário inválido.",
      400,
      "INVALID_USER_ID"
    );
  }

  const { name, weight_kg, height_cm } = data;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof weight_kg !== "number" ||
    !Number.isFinite(weight_kg) ||
    typeof height_cm !== "number" ||
    !Number.isFinite(height_cm) ||
    weight_kg <= 0 ||
    height_cm <= 0
  ) {
    throw new AppError(
      "Preencha os dados do perfil corretamente.",
      400,
      "INVALID_PROFILE_DATA"
    );
  }

  const user = await usersRepository.updateProfile(
    userId,
    name.trim(),
    weight_kg,
    height_cm
  );

  if (!user) {
    throw new AppError(
      "Usuário não encontrado.",
      404,
      "USER_NOT_FOUND"
    );
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    weight_kg: user.weight_kg,
    height_cm: user.height_cm,
  };
}


export async function updateProfileImage(
  userId: number,
  image: Buffer
) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError(
      "ID de usuário inválido.",
      400,
      "INVALID_USER_ID"
    );
  }

  if (!Buffer.isBuffer(image) || image.length === 0) {
    throw new AppError(
      "Imagem inválida.",
      400,
      "INVALID_PROFILE_IMAGE"
    );
  }

  const updated = await usersRepository.updateProfileImage(
    userId,
    image
  );

  if (!updated) {
    throw new AppError(
      "Usuário não encontrado.",
      404,
      "USER_NOT_FOUND"
    );
  }

  return {
    message: "Foto de perfil atualizada com sucesso!",
  };
}


export async function findProfileImage(userId: number) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError(
      "ID de usuário inválido.",
      400,
      "INVALID_USER_ID"
    );
  }

  const image = await usersRepository.findProfileImage(userId);

  if (!image) {
    throw new AppError(
      "Foto de perfil não encontrada.",
      404,
      "PROFILE_IMAGE_NOT_FOUND"
    );
  }

  return image;
}

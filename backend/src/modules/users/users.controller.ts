import { Request, Response, NextFunction } from "express";
import * as usersService from "./users.service";

// Recebe a requisição de cadastro
export async function register(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = await usersService.register(req.body);

    res.status(201).json({
      message: "Usuário cadastrado com sucesso!",
      user,
    });
  } catch (error) {
    next(error);
  }
}

// Busca os dados do usuário autenticado
export async function findMe(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const user = await usersService.findById(userId);

    res.status(200).json({
      user,
    });
  } catch (error) {
    next(error);
  }
}

// Atualiza a meta diária de hidratação
export async function updateHydrationGoal(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;
    const { hydration_goal_ml } = req.body;

    const result = await usersService.updateHydrationGoal(
      userId,
      hydration_goal_ml
    );

    res.status(200).json({
      message: "Meta de hidratação atualizada com sucesso!",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}


// Atualiza os dados básicos do perfil
export async function updateProfile(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const result = await usersService.updateProfile(
      userId,
      req.body
    );

    res.status(200).json({
      message: "Perfil atualizado com sucesso!",
      user: result,
    });
  } catch (error) {
    next(error);
  }
}


export async function updateProfileImage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    if (!req.file) {
      return res.status(400).json({
        message: "Nenhuma imagem foi enviada.",
      });
    }

    const result = await usersService.updateProfileImage(
      userId,
      req.file.buffer
    );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}


export async function findProfileImage(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const image = await usersService.findProfileImage(userId);

    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "private, no-cache");

    res.status(200).send(image);
  } catch (error) {
    next(error);
  }
}

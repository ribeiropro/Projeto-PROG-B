import { Request, Response, NextFunction } from "express";
import * as service from "./workout_sessions.service";

// Lista as sessões de treino
export async function findAll(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const sessions = await service.findAll(userId);

    res.json(sessions);
  } catch (error) {
    next(error);
  }
}

// Busca uma sessão específica
export async function findById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);

    const session = await service.findById(id, userId);

    res.json(session);
  } catch (error) {
    next(error);
  }
}

// Cria uma nova sessão
export async function create(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const session = await service.create(userId, req.body);

    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
}

// Finaliza uma sessão
export async function finish(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);

    const session = await service.finish(id, userId);

    res.json(session);
  } catch (error) {
    next(error);
  }
}

// Exclui uma sessão
export async function remove(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);

    await service.remove(id, userId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

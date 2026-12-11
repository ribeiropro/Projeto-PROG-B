import { Request, Response, NextFunction } from "express";
import * as service from "./session_sets.service";

// Lista as séries de uma sessão
export async function findAll(req: Request, res: Response, next: NextFunction) {
  try {
    const sessionId = Number(req.params.sessionId);
    const userId = res.locals.userId;

    const sessionSets = await service.findAll(sessionId, userId);

    res.status(200).json(sessionSets);
  } catch (error) {
    next(error);
  }
}

// Busca uma série específica
export async function findById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const userId = res.locals.userId;

    const sessionSet = await service.findById(id, userId);

    res.status(200).json(sessionSet);
  } catch (error) {
    next(error);
  }
}

// Cria uma série
export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = res.locals.userId;

    const sessionSet = await service.create(userId, req.body);

    res.status(201).json(sessionSet);
  } catch (error) {
    next(error);
  }
}

// Atualiza uma série
export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const userId = res.locals.userId;

    const sessionSet = await service.update(id, userId, req.body);

    res.status(200).json(sessionSet);
  } catch (error) {
    next(error);
  }
}

// Exclui uma série
export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const userId = res.locals.userId;

    await service.remove(id, userId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

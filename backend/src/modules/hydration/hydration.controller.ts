import { Request, Response, NextFunction } from "express";
import * as service from "./hydration.service";

// Lista os registros de hidratação
export async function findAll(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const records = await service.findAll(userId);

    res.json(records);
  } catch (error) {
    next(error);
  }
}

// Busca um registro específico
export async function findById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);

    const record = await service.findById(id, userId);

    res.json(record);
  } catch (error) {
    next(error);
  }
}

// Cria um registro de hidratação
export async function create(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;

    const record = await service.create(userId, req.body);

    res.status(201).json(record);
  } catch (error) {
    next(error);
  }
}

// Atualiza um registro
export async function update(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = res.locals.userId;
    const id = Number(req.params.id);

    const record = await service.update(id, userId, req.body);

    res.json(record);
  } catch (error) {
    next(error);
  }
}

// Exclui um registro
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

import { Request, Response, NextFunction } from "express";
import { UsersService } from "../services/users.service";
import { createUserSchema } from "../schemas/user.schema";

const service = new UsersService();

export async function getUsers(req: Request, res: Response) {
  const users = await service.listAll();
  res.json(users);
}

export async function getUserById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const user = await service.getById(id);
    res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function createUser(req: Request, res: Response, next: NextFunction) {
  try {
    const data = createUserSchema.parse(req.body);
    const user = await service.create(data);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const user = await service.update(id, req.body);
    res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function deleteUser(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const result = await service.delete(id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

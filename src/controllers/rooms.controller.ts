import { Request, Response, NextFunction } from "express";
import { RoomsService } from "../services/rooms.service";
import { createRoomSchema } from "../schemas/room.schema";

const service = new RoomsService();

export async function getRooms(req: Request, res: Response) {
  res.json(await service.listAll());
}

export async function getRoomById(req: Request, res: Response) {
  const id = Number(req.params.id);
  res.json(await service.getById(id));
}

export async function createRoom(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = createRoomSchema.parse(req.body);
    const room = await service.create(data);
    res.status(201).json(room);
  } catch (error) {
    next(error);
  }
}

export async function updateRoom(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    res.json(await service.update(id, req.body));
  } catch (error) {
    next(error);
  }
}

export async function deleteRoom(req: Request, res: Response) {
  const id = Number(req.params.id);
  res.json(await service.delete(id));
}

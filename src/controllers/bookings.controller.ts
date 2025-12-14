import { Request, Response, NextFunction } from "express";
import { BookingsService } from "../services/bookings.service";
import { createBookingSchema } from "../schemas/booking.schema";

const service = new BookingsService();

export async function getBookings(req: Request, res: Response) {
  res.json(await service.listAll());
}

export async function getBookingById(req: Request, res: Response) {
  const id = Number(req.params.id);
  res.json(await service.getById(id));
}

export async function getBookingsByRoom(req: Request, res: Response) {
  const roomId = Number(req.params.id);
  res.json(await service.listByRoom(roomId));
}

export async function createBooking(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = createBookingSchema.parse(req.body);
    const booking = await service.create(data);
    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
}

export async function deleteBooking(req: Request, res: Response) {
  const id = Number(req.params.id);
  res.json(await service.delete(id));
}

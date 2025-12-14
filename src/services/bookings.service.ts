import pool from "../db";
import { CreateBookingInput } from "../schemas/booking.schema";

export class BookingsService {

  async listAll() {
    const [rows] = await pool.query("SELECT * FROM bookings");
    return rows;
  }

 
  async getById(id: number) {
    const [rows]: any = await pool.query("SELECT * FROM bookings WHERE id = ?", [id]);
    return rows[0];
  }

 
  async listByRoom(roomId: number) {
    const [rows]: any = await pool.query(
      "SELECT * FROM bookings WHERE room_id = ? ORDER BY date, start_time",
      [roomId]
    );
    return rows;
  }


  async create(data: CreateBookingInput) {
    const { userId, roomId, date, startTime, endTime } = data;

   
    if (startTime >= endTime) {
      const err: any = new Error("El endTime debe ser mayor que startTime");
      err.status = 400;
      throw err;
    }

    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bookingDate = new Date(date + "T00:00:00");
    if (bookingDate < today) {
      const err: any = new Error("No se pueden crear reservas en fechas pasadas");
      err.status = 400;
      throw err;
    }

    
    const [userRows]: any = await pool.query("SELECT * FROM users WHERE id = ?", [userId]);
    if (userRows.length === 0) {
      const err: any = new Error("El usuario no existe");
      err.status = 400;
      throw err;
    }

    
    const [roomRows]: any = await pool.query("SELECT * FROM rooms WHERE id = ?", [roomId]);
    if (roomRows.length === 0) {
      const err: any = new Error("La sala no existe");
      err.status = 400;
      throw err;
    }

    
    const [conflicts]: any = await pool.query(
      `SELECT * FROM bookings
       WHERE room_id = ? AND date = ? AND (
         (start_time < ? AND end_time > ?) OR
         (start_time < ? AND end_time > ?) OR
         (start_time >= ? AND end_time <= ?)
       )`,
      [roomId, date, endTime, endTime, startTime, startTime, startTime, endTime]
    );
    if (conflicts.length > 0) {
      const err: any = new Error("La sala ya tiene una reserva en ese horario");
      err.status = 400;
      throw err;
    }

   
    const [userBookings]: any = await pool.query(
      "SELECT * FROM bookings WHERE user_id = ? AND date = ?",
      [userId, date]
    );
    if (userBookings.length >= 2) {
      const err: any = new Error("El usuario ya tiene 2 reservas en este día");
      err.status = 400;
      throw err;
    }

    const [result]: any = await pool.query(
      "INSERT INTO bookings (user_id, room_id, date, start_time, end_time) VALUES (?, ?, ?, ?, ?)",
      [userId, roomId, date, startTime, endTime]
    );


    const [rows]: any = await pool.query("SELECT * FROM bookings WHERE id = ?", [result.insertId]);
    return rows[0];
  }

  async delete(id: number) {
    await pool.query("DELETE FROM bookings WHERE id = ?", [id]);
    return { deleted: true };
  }
}

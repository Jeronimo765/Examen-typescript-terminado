import express from "express";
import bookingsRoutes from "./routes/bookings.routes";
import roomsRoutes from "./routes/rooms.routes";
import usersRoutes from "./routes/users.routes";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/bookings", bookingsRoutes);
app.use("/rooms", roomsRoutes);
app.use("/users", usersRoutes);

app.listen(PORT, () => {
  console.log(` Servidor escuchando en http://localhost:${PORT}`);
});

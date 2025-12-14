import express from "express";

import usersRoutes from "./routes/users.routes";
import roomsRoutes from "./routes/rooms.routes";
import bookingsRoutes from "./routes/bookings.routes";

import { logger } from "./middlewares/logger.middleware";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/users", usersRoutes);
app.use("/rooms", roomsRoutes);
app.use("/bookings", bookingsRoutes);

app.use(errorHandler);

export default app;

import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import ticketRoutes from "./routes/ticket.routes.js";

const app = express();

// middlewares globales
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API Tickets running" });
});
app.use("/api/tickets", ticketRoutes);
app.use("/api/users", userRoutes);

export default app;

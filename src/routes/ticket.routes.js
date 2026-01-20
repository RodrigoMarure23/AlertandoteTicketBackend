import { Router } from "express";
import {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../controllers/ticket.controller.js";
import { authJwt } from "../middlewares/authJwt.middleware.js";
import { optionalAuth } from "../middlewares/optionalAuth.middleware.js";

const router = Router();

/* 🔓 CONSULTA PÚBLICA */
router.get("/", optionalAuth, getTickets);

/* 🔐 PROTEGIDO */
router.get("/:id", authJwt, getTicketById);
router.post("/", authJwt, createTicket);
router.put("/:id", authJwt, updateTicket);
router.delete("/:id", authJwt, deleteTicket);

export default router;


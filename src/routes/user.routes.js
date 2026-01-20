import { Router } from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  login,
} from "../controllers/user.controller.js";
import { authJwt } from "../middlewares/authJwt.middleware.js";
import { isAdmin } from "../middlewares/role.middleware.js";
const router = Router();

// CRUD
router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", authJwt, isAdmin, deleteUser); // 🔐 solo admin puede eliminar usuarios
router.post("/login", login);

export default router;

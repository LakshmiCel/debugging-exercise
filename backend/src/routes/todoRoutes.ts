import { Router } from "express";
import {
  getTodos,
  getTodo,
  getStats,
  searchTodos,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
} from "../controllers/todoController";

const router = Router();

router.get("/", getTodos);
router.get("/:id", getTodo);
router.get("/stats", getStats);
router.get("/search", searchTodos);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.patch("/:id", toggleTodo);
router.delete("/:id", deleteTodo);

export default router;

import express from "express";
import {
  getAllTask,
  createTask,
  deleteTask,
  updateTask,
} from "../controllers/taskControllers.js";
const router = express.Router();
router.get("/", getAllTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
export default router;

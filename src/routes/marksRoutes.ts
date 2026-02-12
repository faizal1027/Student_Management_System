import express from "express";
import {
  addMark,
  getMarks,
  updateMark,
  deleteMark
} from "../controllers/marksController";

const router = express.Router();

router.post("/", addMark);
router.get("/", getMarks);
router.put("/:id", updateMark);
router.delete("/:id", deleteMark);

export default router;

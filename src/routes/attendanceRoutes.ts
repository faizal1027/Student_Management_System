import express from "express";
import {
  addAttendance,
  getAttendance,
   updateAttendance,
   //deleteAttendance
} from "../controllers/attendanceController";

const router = express.Router();

router.post("/", addAttendance);
router.get("/", getAttendance);
router.put("/:id", updateAttendance );
//router.delete("/:id",  deleteAttendance);
export default router;

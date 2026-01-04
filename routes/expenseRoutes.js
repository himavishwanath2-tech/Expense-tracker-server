import express, { Router } from "express"
import { addexpense, deleteexpense, geteexpense, getsingleexpense, updateexpense } from "../controllers/expenseControllers.js";
const router=express.Router();

router.post("/insert",addexpense)
router.get("/view-all",geteexpense)
router.get("/view/:id",getsingleexpense)
router.put("/edit/:id",updateexpense)
router.delete("/delete/:id",deleteexpense)

export default router;
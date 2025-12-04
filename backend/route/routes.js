import express from "express"
import emp from "../Controller/employeeController.js"
const router=express.Router();

router.post("/add",emp.addemployee);
router.delete("/delete/:id",emp.deleteEmployee);
router.get("/all",emp.getEmployee);
router.get("/emp/:id",emp.getEmployeeById);
router.put("/update/:id",emp.updatEmployee);
export default router;

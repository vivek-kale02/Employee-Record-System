import db from "../db/connecion.js"

class employee{
   addemployee(req,res){
    const {emp_name,emp_designation,emp_joiningdate}=req.body;
    db.query("insert into employee(emp_name,emp_designation,emp_joiningdate) values(?,?,?)",
         [emp_name,emp_designation,emp_joiningdate],
         (err)=>{
            if(err){
                return res.json({
                    error:err,
                })
            }
                return res.json({
                    message:"data added"
                })
            
         }
    )
   }
   deleteEmployee(req,res){
    const id=req.params.id;
    db.query("delete from employee where emp_id=?",
        [id],
        (err)=>{
            if(err){
                return res.json({
                    error:err
                })
            }
            return res.json({
                message:`delete the employee${id}`
            })
        }
    )
   }
   getEmployee(req,res){
    db.query("select *from employee",
        (err,result)=>{
            if(err){
                return res.json({
                    error:err
                })
            }
            return res.json({
                data:result
            })
        }
    )
   }
   getEmployeeById(req,res){
    const id=req.params.id;
    db.query("select *from employee where emp_id=?",
        [id],
        (err,result)=>{
            if(err){
                return res.json({
                    error:err
                })
            }
            return res.json({
                data:result
            })
        }
    )
   }
   updatEmployee(req,res){
    const id=req.params.id;
    const {emp_name}=req.body;
    db.query("update employee set emp_name=? where emp_id=?",
        [emp_name,id],
        (err,result)=>{
            if(err){
                return res.json({
                    error:err
                })
            }
            return res.json({
                message:"emp updated",
                data:result
            })
        }
    )
   }
}

export default new employee;
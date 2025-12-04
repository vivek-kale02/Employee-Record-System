import mysql from"mysql2"
const db=mysql.createConnection({
  host:"localhost",
  user:"root",
  password:"root123",
  database:"employeeRecord"
});

db.connect((err)=>{
    if(err){
        console.log("database not connected");
    }
    else{
        console.log("database connected");
    }
});
export default db;
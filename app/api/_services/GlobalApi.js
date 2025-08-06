const { default: axios } = require("axios");

const GetAllGrade= ()=>axios.get("/api/grade")
const CreateNewStudent= (data)=>axios.post("/api/students",data)
const GetAllStudent= ()=>axios.get("/api/students")
const DeleteStudent= (id)=>axios.delete(`/api/students?id=${id}`)
const GetAtendance=(grade,month)=>axios.get(`/api/attendance?grade=${grade}&month=${month}`)

const MarkAttendance=(data)=>axios.post("/api/attendance",data)

export default{
        GetAllGrade,
        GetAllStudent,
        CreateNewStudent,
        DeleteStudent,
        GetAtendance,
        MarkAttendance,
}
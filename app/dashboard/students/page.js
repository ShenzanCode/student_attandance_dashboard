"use client"
import React, { useEffect } from 'react'
import AddNewStudent from './_components/AddNewStudent'
import GlobalApi from '@/app/api/_services/GlobalApi'
import StudentListTable from './_components/StudentListTable'

const Student = () => {
  const [students, setStudents] = React.useState([]); // State to hold students data
  // Fetch all students when the component mounts
  useEffect(() => {
    GetAllStudent();
  }, []); // Empty dependency array to run only once
  const GetAllStudent=()=>{
   GlobalApi.GetAllStudent().then((res)=>{
    setStudents(res.data)
   }).catch((err)=>{
    console.log(err)
   }  )
  }
  return (
    <div className=' p-7'>
        <h2 className="text-2xl font-bold flex justify-between items-center">
          Students
          <AddNewStudent/>
        </h2>
        <StudentListTable students={students}/>
    </div>
  )
}

export default Student
"use client"
import GgradeSelection from '@/app/_components/GgradeSelection'
import MothSelection from '@/app/_components/MothSelection'
import GlobalApi from '@/app/api/_services/GlobalApi'
import { Button } from '@/components/ui/button'
import moment from 'moment/moment'
import React, { useState } from 'react'
import AttendanceGrid from './_components/AttendanceGriad.jsx'

const Attendance = () => {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [attendanceList, setAttendanceList] = useState();

  // use to fech attendance list for given month and grade
  const onSearchHandler = () => {
    const month=moment(selectedMonth).format("MM/YYYY")
    console.log(month)
    GlobalApi.GetAtendance(selectedGrade, month)
      .then((res) => {
        console.log(res.data)
        setAttendanceList(res.data)
      })
      .catch((err) => {
        console.error(err);
      });
  }

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Attendance</h2>
      
      {/* Search options */}
      <div className='flex gap-4 border p-5 shadow rounded-lg items-center'>
        <div className='flex gap-2 items-center'>
          <label className='text-sm font-medium'>Select Month</label>
          <MothSelection 
            selectedMonth={(value) => setSelectedMonth(value)} 
          />
        </div>
        
        <div className='flex gap-2 items-center'>
          <label className='text-sm font-medium'>Select Grade</label>
          <GgradeSelection 
            onGradeChange={(value) => setSelectedGrade(value)}
          />
        </div>
        
        <Button
          onClick={onSearchHandler}
          disabled={!selectedMonth || !selectedGrade}
          className='ml-auto'
        >
          Search
        </Button>
      </div>
      
      {/* Student attendance grid will go here */}
      <div className='mt-8'>
        {/* Add your attendance grid/table component here */}
        <AttendanceGrid attendance={attendanceList} selectedMonth={selectedMonth}/>
      </div>
    </div>
  )
}

export default Attendance
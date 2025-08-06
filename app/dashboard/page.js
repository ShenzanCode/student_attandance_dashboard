"use client"
import { useTheme } from 'next-themes'
import React, { useEffect } from 'react'


const Dashboard = () => {
  const { setTheme } = useTheme();

  useEffect(()=>{
    setTheme('light')
  }, [])
  return (
    <div>
        <h1 className="text-3xl font-bold underline">
          Dashboard
        </h1>
        <p className="text-gray-500">Welcome to the dashboard!</p>
        <p className="text-gray-500">You can add your dashboard content here.</p>
    </div>
  )
}

export default Dashboard
"use client"
import React, { useEffect, useState } from 'react'
import GlobalApi from '../api/_services/GlobalApi'

const GradeSelection = ({ register, isLoading = false, selectedValue, onGradeChange, defaultValue = "" }) => {
  const [grades, setGrades] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        setLoading(true)
        const res = await GlobalApi.GetAllGrade()
        setGrades(res.data || [])
        setError(null)
      } catch (err) {
        console.error("Error fetching grades:", err)
        setError("Failed to load grades. Please try again later.")
        setGrades([])
      } finally {
        setLoading(false)
      }
    }

    fetchGrades()
  }, [])

  const handleChange = (e) => {
    const selectedValue = e.target.value
    if (onGradeChange) {
      onGradeChange(selectedValue)
    }
  }

  if (loading) {
    return (
      <div className="py-3 bg-gray-100 border border-gray-300 rounded-md my-3 animate-pulse">
        Loading grades...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-red-500 text-sm py-2">
        {error}
      </div>
    )
  }

  return (
    <div>
      <select
        id="grade"
        className="py-2 bg-gray-100 border border-gray-300 rounded-md my-2 w-full"
        {...register && register("grade", { required: "Grade is required" })}
        onChange={handleChange}
        defaultValue={defaultValue}
        disabled={isLoading || grades.length === 0}
      >
        <option value="">Select a grade</option>
        {grades.map((grade) => (
          <option key={grade.id} value={grade.grade}>
            {grade.grade}
          </option>
        ))}
      </select>
    </div>
  )
}

export default GradeSelection
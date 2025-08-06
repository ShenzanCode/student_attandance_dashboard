"use client";
import React, { useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import moment from "moment";
import axios from "axios";

// ✅ Checkbox Cell Renderer
const CheckboxRenderer = (props) => {
  const { value, setValue } = props;
  const isChecked = value === "1";

  const handleChange = (e) => {
    const newStatus = e.target.checked ? "1" : "0";
    setValue(newStatus); // This triggers valueSetter
  };

  return (
    <input
      type="checkbox"
      checked={isChecked}
      onChange={handleChange}
      style={{ cursor: "pointer" }}
    />
  );
};

// ✅ Main Attendance Grid Component
const AttendanceGrid = ({ attendance, selectedMonth }) => {
  const [rowData, setRowData] = useState([]);
  const [colDefs, setColDefs] = useState([]);

  // ✅ Days in month utility
  const daysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // ✅ Generate Column Definitions
  useEffect(() => {
    const year = moment(selectedMonth).year();
    const month = moment(selectedMonth).month();
    const numDays = daysInMonth(year, month);

    const baseCols = [
      {
        field: "studentId",
        headerName: "Student ID",
        pinned: "left",
        editable: false,
      },
      {
        field: "name",
        headerName: "Name",
        pinned: "left",
        editable: false,
      },
    ];

    const dayCols = Array.from({ length: numDays }, (_, index) => {
      const day = index + 1;

      return {
        field: `day${day}`,
        headerName: `${day}`,
        width: 60,
        editable: true,
        cellRenderer: CheckboxRenderer,
        valueGetter: (params) => {
          return params.data[`day${day}`] ?? "0"; // Default to "0" (Absent)
        },
        valueSetter: (params) => {
          const newStatus = params.newValue;
          const studentId = params.data.studentId;
          const date = moment(selectedMonth).date(day).format("YYYY-MM-DD");

          if (!["1", "0"].includes(newStatus)) {
            console.warn(`Invalid status: ${newStatus}`);
            return false;
          }

          // ✅ Update the data directly
          params.data[`day${day}`] = newStatus;

          // ✅ Send to backend
          axios
            .post("/api/attendance", {
              student_id: studentId,
              present: newStatus === "1",
              date,
              day,
            })
            .then((res) => {
              console.log("Attendance saved:", res.data);
            })
            .catch((err) => {
              console.error("Error saving attendance:", err);
            });

          return true;
        },
      };
    });

    setColDefs([...baseCols, ...dayCols]);
  }, [selectedMonth, attendance]);

  // ✅ Populate row data (unique students)
  useEffect(() => {
    const uniqueStudents = [];
    const seen = new Set();

    if (Array.isArray(attendance)) {
      attendance.forEach((entry) => {
        if (!seen.has(entry.studentId)) {
          seen.add(entry.studentId);
          const studentEntry = {
            studentId: entry.studentId,
            name: entry.name,
            id: entry.studentId,
          };

          // Add all attendance days for this student
          attendance.forEach((a) => {
            if (a.studentId === entry.studentId) {
              const day = moment(a.date).date();
              studentEntry[`day${day}`] = a.present ? "1" : "0";
            }
          });

          uniqueStudents.push(studentEntry);
        }
      });
    }

    setRowData(uniqueStudents);
  }, [attendance]);

  return (
    <div className="ag-theme-alpine" style={{ height: 500, width: "100%" }}>
      <h2 className="text-xl font-semibold mb-4">Attendance Grid</h2>
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        pagination={true}
        paginationPageSize={10}
        domLayout="autoHeight"
      />
    </div>
  );
};

export default AttendanceGrid;

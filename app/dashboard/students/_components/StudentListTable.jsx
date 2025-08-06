'use client';

import React, { useState, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { Button } from '@/components/ui/button';
import { Search, Trash } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction
} from '@/components/ui/alert-dialog';
import GlobalApi from '@/app/api/_services/GlobalApi';

// Import Toastify
import { toast } from 'react-toastify';

// Make sure to initialize Toastify in your main app or in the top-level component

const StudentListTable = ({ students, onStudentDeleted }) => {
  const [rowData, setRowData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteStudentId, setDeleteStudentId] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (students) setRowData(students);
  }, [students]);

  // Handle delete button click, opening the dialog and setting the student ID to delete
  const handleDeleteClick = (studentId) => {
    setDeleteStudentId(studentId);
    setIsDeleteDialogOpen(true);
  };

  // Confirm delete and handle API request
  const handleDeleteConfirm = async () => {
    if (!deleteStudentId) return;

    setIsDeleting(true); // Set loading state
    try {
      const response = await GlobalApi.DeleteStudent(deleteStudentId);
      console.log('Delete response:', response);
      
      if (response.data?.success) {
        setRowData(prev => prev.filter(student => student.id !== deleteStudentId)); // Remove student from the list
        onStudentDeleted?.(deleteStudentId); // Notify parent component about the deletion
        
        // Show success toast notification
        toast.success('Student deleted successfully!');
        
        // Refresh the page after successful deletion
        window.location.reload();
      } 
    } catch (error) {
      console.error('Delete error:', error);
      // Display error notification to the user
      toast.error('An error occurred while deleting the student.');
    } finally {
      setIsDeleting(false); // Reset loading state
      setIsDeleteDialogOpen(false); // Close dialog
      setDeleteStudentId(null); // Reset student ID
    }
  };

  // Custom delete button with Trash icon
  const CustomBtn = (props) => {
    return (
      <Button 
        variant="destructive" 
        onClick={() => handleDeleteClick(props.data.id)} // Trigger delete dialog
        disabled={isDeleting} // Disable button while deleting
      >
        <Trash className="w-4 h-4" />
      </Button>
    );
  };

  const [colData] = useState([
    { field: 'id', filter: true },
    { field: 'name', filter: true },
    { field: 'address', filter: true },
    { field: 'contact', filter: true },
    {
      field: 'action',
      cellRenderer: CustomBtn, // Custom delete button renderer
    },
  ]);

  // Filter row data based on search term
  const filteredRowData = rowData.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="ag-theme-alpine" style={{ height: 400, width: '100%' }}>
      <div className="flex items-center space-x-2 mb-4">
        <Search className="w-4 h-4" />
        <input
          type="text"
          placeholder="Search by name..."
          className="border border-gray-300 rounded-lg p-2 flex-1"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Display total student count */}
      <div className="mb-4 text-lg font-semibold">
        Total Students: {filteredRowData.length}
      </div>

      <AgGridReact
        columnDefs={colData}
        rowData={filteredRowData}
        pagination={true}
        paginationPageSize={10}
        domLayout="autoHeight"
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete student #{deleteStudentId}. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              disabled={isDeleting} // Disable "Confirm Delete" button during deletion
            >
              {isDeleting ? 'Deleting...' : 'Confirm Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default StudentListTable;

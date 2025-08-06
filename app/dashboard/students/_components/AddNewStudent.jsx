"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import GlobalApi from "@/app/api/_services/GlobalApi";
import { toast } from "react-toastify";

const AddNewStudent = () => {
  const [open, setOpen] = useState(false);
  const [grades, setGrades] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // Added loading state
  const [error, setError] = useState(null); // Added error state

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    GetAllGrades();
  }, []);

  const GetAllGrades = async () => {
    try {
      const res = await GlobalApi.GetAllGrade();
      setGrades(res.data);
    } catch (error) {
      console.error("Error fetching grades:", error);
      setError("Failed to load grades. Please try again later.");
    }
  };

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      console.log("Form data:", data);

      // Find the grade object to get its ID
      const selectedGrade = grades.find((g) => g.grade === data.grade);
      if (!selectedGrade) {
        throw new Error("Selected grade not found");
      }

      // Prepare data to match backend API expectations
      const studentData = {
        name: data.name, // Changed from fullName to name
        grade: data.grade, // Transform grade to gradeId
        address: data.address,
        contact: data.contact, // Changed from contactNumber to contact
      };

      const response = await GlobalApi.CreateNewStudent(studentData);
      console.log("Student added successfully:", response.data);

      setOpen(false);
      reset();
      toast.success("Student added successfully!");
    } catch (error) {
      console.error("Error adding student:", error);
      setError(`Failed to add student: ${error.message || "Please try again."}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="bg-white text-black hover:bg-indigo-700 hover:text-white"
        disabled={isLoading}
      >
        Add New Student
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
            <DialogDescription>
              Please fill in the details to add a new student.
            </DialogDescription>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4 m-6">
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <div className="py-2">
                <label htmlFor="name" className="block text-sm font-medium">
                  Full Name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Shenzan Ali"
                  className="my-3"
                  {...register("name", { required: "Full Name is required" })} // Changed to "name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="flex flex-col py-2">
                <label htmlFor="grade" className="block text-sm font-medium">
                  Select Grade
                </label>
                <select
                  id="grade"
                  className="py-3 bg-gray-100 border border-gray-300 rounded-md my-3"
                  {...register("grade", { required: "Grade is required" })}
                  disabled={isLoading || grades.length === 0}
                >
                  <option value="">Select a grade</option>
                  {grades.map((grade, index) => (
                    <option key={index} value={grade.grade}>
                      {grade.grade}
                    </option>
                  ))}
                </select>
                {errors.grade && (
                  <p className="text-red-500 text-sm mt-1">{errors.grade.message}</p>
                )}
              </div>

              <div className="py-2">
                <label htmlFor="contact" className="block text-sm font-medium">
                  Contact Number
                </label>
                <Input
                  id="contact"
                  type="tel"
                  placeholder="03495221591"
                  className="my-3"
                  {...register("contact", { // Changed to "contact"
                    required: "Contact Number is required",
                    pattern: {
                      value: /^[0-9]{11}$/,
                      message: "Please enter a valid 11-digit number",
                    },
                  })}
                />
                {errors.contact && (
                  <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>
                )}
              </div>

              <div className="py-2">
                <label htmlFor="address" className="block text-sm font-medium">
                  Address
                </label>
                <Input
                  id="address"
                  type="text"
                  placeholder="mankkera Bhakkar, Pakistan"
                  className="my-3"
                  {...register("address", { required: "Address is required" })}
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                )}
              </div>

              <div className="flex justify-end mt-5 gap-3">
                <Button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="bg-white text-black hover:bg-indigo-700 hover:text-white mr-2"
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-indigo-700 text-white hover:bg-white hover:text-black"
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Save"}
                </Button>
              </div>
            </form>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewStudent;
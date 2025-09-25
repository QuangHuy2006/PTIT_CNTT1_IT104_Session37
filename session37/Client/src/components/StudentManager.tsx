import React from "react";
import StudentList from "./StudentList";
import StudentHeader from "./StudentHeader";
import StudentFilter from "./StudentFilter";
import { useSelector } from "react-redux";

const StudentManager: React.FC = () => {
  const students = useSelector((state) => state.totalStudents)
  return (
    <div className="manager-container">
      {/* Header */}
      <StudentHeader />
      {/* Filter */}
      <StudentFilter />
      {/* Student List */}
      <StudentList students={students} />
    </div>
  );
};

export default StudentManager;

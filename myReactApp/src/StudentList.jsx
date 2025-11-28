import React, { useState } from "react";

export default function StudentList() {
  // Dummy list of 95 students
  const students = Array.from({ length: 95 }, (_, i) => ({
    id: i + 1,
    name: `Student ${i + 1}`,
  }));

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);

  const totalPages = Math.ceil(students.length / studentsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div >
      <h1 >Student List</h1>

      <ul >
        {currentStudents.map((student) => (
          <li
            key={student.id}
          >
            {student.id}. {student.name}
          </li>
        ))}
      </ul>

      <div>
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span >
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

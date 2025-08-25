import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/students');
      setStudents(res.data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await axios.delete(`http://localhost:5000/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.error("Failed to delete student:", error);
    }
  };

  return (
    <div>
      <h2>Student List</h2>
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <ul>
          {students.map(student => (
            <li key={student._id}>
              {student.name} - {student.rollNo} - {student.department} - {student.marks}
              <button onClick={() => deleteStudent(student._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentList;

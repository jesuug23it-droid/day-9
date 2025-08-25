// client/src/components/AddStudent.js
import React, { useState } from 'react';
import axios from 'axios';

const AddStudent = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: '',
    rollNo: '',
    department: '',
    marks: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      ...form,
      rollNo: Number(form.rollNo),
      marks: Number(form.marks),
    };

    try {
      await axios.post('http://localhost:5000/students', dataToSend);
      setForm({ name: '', rollNo: '', department: '', marks: '' });
      onAdd();
    } catch (error) {
      console.error("Failed to add student:", error);
      alert("Failed to add student, please try again.");
    }
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="rollNo"
          placeholder="Roll No"
          value={form.rollNo}
          onChange={handleChange}
          required
          type="number"
        />
        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <input
          name="marks"
          placeholder="Marks"
          value={form.marks}
          onChange={handleChange}
          required
          type="number"
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddStudent;

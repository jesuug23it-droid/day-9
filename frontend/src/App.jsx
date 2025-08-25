// client/src/App.js
import React, { useState } from 'react';
import StudentList from './components/StudentList';
import AddStudent from './components/AddStudent';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleAdd = () => {
    setRefresh(!refresh); // Toggle to trigger refresh
  };

  return (
    <div className="App">
      <h1>Student CRUD App</h1>
      <AddStudent onAdd={handleAdd} />
      <StudentList key={refresh} />
    </div>
  );
}

export default App;

import { useState } from "react";
import "./App.css";

function StudentCard({ id, name, course, onDelete }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{course}</p>
      <button className="delete-btn" onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (name.trim() && course.trim()) {
      const newStudent = { id: Date.now(), name, course };
      setStudents([...students, newStudent]);
      setName("");
      setCourse("");
    }
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="container">
      <h1>🎓 Student Directory</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <button className="add-btn" onClick={addStudent}>
          Add Student
        </button>
      </div>

      <div className="cards">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            course={student.course}
            onDelete={deleteStudent}
          />
        ))}
      </div>
    </div>
  );
}

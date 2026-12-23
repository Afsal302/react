
import { useState } from "react";
import Header from "./Header.jsx";
import StudentCard from "./StudentCard.jsx";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  // Add Student
  function addStudent() {

    if (name === "" || age === "" || course === "") {
      alert("Please fill all fields!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setCourse("");
  }

  // Delete Student
  function deleteStudent(id) {

    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  }

  return (
    <div>

      <Header />

      <div className="container">

        <h2>Add Student</h2>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button onClick={addStudent}>
          Add Student
        </button>

        <h2>Student List</h2>

        <h3>Total Students: {students.length}</h3>

        <div className="student-list">

          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              deleteStudent={deleteStudent}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default App;

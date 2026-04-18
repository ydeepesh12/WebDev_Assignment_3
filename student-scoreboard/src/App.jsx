import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Aarav Mehta", score: 82 },
  { id: 2, name: "Priya Singh", score: 35 },
  { id: 3, name: "Rohan Gupta", score: 61 },
  { id: 4, name: "Sneha Joshi", score: 29 },
  { id: 5, name: "Vikram Rao", score: 90 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: Number(newScore) } : s))
    );
  };

  const totalStudents = students.length;
  const passing = students.filter((s) => s.score >= 40).length;
  const average =
    totalStudents > 0
      ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / totalStudents)
      : 0;

  return (
    <div className="app">
      <Header />

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-label">Total Students</span>
          <span className="stat-value">{totalStudents}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Passing</span>
          <span className="stat-value pass-text">{passing}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Failing</span>
          <span className="stat-value fail-text">{totalStudents - passing}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Class Average</span>
          <span className="stat-value">{average}</span>
        </div>
      </div>

      <StudentTable students={students} onUpdateScore={updateScore} />
      <AddStudentForm onAddStudent={addStudent} />
    </div>
  );
}

export default App;

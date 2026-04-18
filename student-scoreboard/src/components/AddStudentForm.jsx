import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Student name cannot be empty.");
      return;
    }
    const numScore = Number(score);
    if (score === "" || isNaN(numScore) || numScore < 0 || numScore > 100) {
      setError("Score must be a number between 0 and 100.");
      return;
    }

    onAddStudent(name.trim(), numScore);
    setName("");
    setScore("");
  };

  return (
    <div className="form-section">
      <h2 className="section-title">Add New Student</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label htmlFor="student-name">Student Name</label>
          <input
            id="student-name"
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="student-score">Score (0–100)</label>
          <input
            id="student-score"
            type="number"
            placeholder="e.g. 75"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-add">
          + Add Student
        </button>
      </form>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export default AddStudentForm;

import { useState } from "react";

function StudentRow({ index, student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);
  const [edited, setEdited] = useState(false);

  const isPassing = student.score >= 40;

  const handleChange = (e) => {
    setInputScore(e.target.value);
    setEdited(true);
  };

  const handleUpdate = () => {
    const val = Number(inputScore);
    if (isNaN(val) || val < 0 || val > 100) {
      alert("Score must be between 0 and 100.");
      return;
    }
    onUpdateScore(student.id, val);
    setEdited(false);
  };

  return (
    <tr>
      <td className="index-cell">{index}</td>
      <td className="name-cell">{student.name}</td>
      <td className="score-cell">{student.score}</td>
      <td>
        <span className={`badge ${isPassing ? "badge-pass" : "badge-fail"}`}>
          {isPassing ? "Pass" : "Fail"}
        </span>
      </td>
      <td className="update-cell">
        <input
          type="number"
          min="0"
          max="100"
          value={inputScore}
          onChange={handleChange}
          className="score-input"
        />
        <button
          onClick={handleUpdate}
          className={`btn-update ${edited ? "btn-update--active" : ""}`}
        >
          Save
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;

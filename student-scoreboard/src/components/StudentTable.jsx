import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-section">
      <h2 className="section-title">All Students</h2>
      {students.length === 0 ? (
        <p className="empty-msg">No students yet. Add one below!</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Score</th>
                <th>Status</th>
                <th>Update Score</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <StudentRow
                  key={student.id}
                  index={index + 1}
                  student={student}
                  onUpdateScore={onUpdateScore}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentTable;

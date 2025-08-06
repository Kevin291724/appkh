import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext';

const StudentList = () => {
  const { students } = useContext(StudentContext);

  return (
    <div className="student-list">
      {students.map(student => (
        <div key={student.id} className="student-item">
          <p><strong>ID:</strong> {student.id}</p>
          <p><strong>Nombre:</strong> {student.name}</p>
        </div>
      ))}
    </div>
  );
};

export default StudentList;
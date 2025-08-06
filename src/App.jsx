import { StudentProvider } from './context/StudentContext';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  return (
    <StudentProvider>
      <div className="app">
        <h1>Lista de Estudiantes</h1>
        <StudentList />
      </div>
    </StudentProvider>
  );
}

export default App;
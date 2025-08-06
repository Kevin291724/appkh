import { createContext, useState, useEffect } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const initialStudents = [
    { id: '1', name: 'Juan' },
    { id: '2', name: 'María' },
    { id: '3', name: 'Carlos' },
  ];

  const [students, setStudents] = useState(initialStudents);

  useEffect(() => {
    const timer = setTimeout(() => {
      const additionalStudents = [
        { id: '11', name: 'Miguel' },
        { id: '12', name: 'Isabel' },
        { id: '13', name: 'Javier' }
      ];
      setStudents([...initialStudents, ...additionalStudents]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <StudentContext.Provider value={{ students }}>
      {children}
    </StudentContext.Provider>
  );
};
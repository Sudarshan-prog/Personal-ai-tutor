import React, { useState } from "react";
import LoginPage from "./LoginPage";
import StudentQuizPage from "./StudentQuizPage";
import TeacherDashboardPage from "./TeacherDashboardPage";

function App() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]); // store student results

  const handleLogin = (userInfo) => {
    setUser(userInfo);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const saveStudentResult = (student, results) => {
    setStudents((prev) => {
      const existing = prev.filter((s) => s.name !== student.name);
      return [...existing, { ...student, results }];
    });
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (user.role === "Student") {
    return (
      <StudentQuizPage
        student={user}
        onLogout={handleLogout}
        onSaveResult={saveStudentResult}
      />
    );
  }

  if (user.role === "Teacher") {
    return (
      <TeacherDashboardPage
        teacher={user}
        students={students}
        onLogout={handleLogout}
      />
    );
  }

  return null;
}

export default App;

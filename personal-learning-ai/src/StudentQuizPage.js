import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  LinearProgress,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { keyframes } from "@emotion/react";
import StudentDashboardPage from "./StudentDashboardPage";

const glowPulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 5px #3f51b5, 0 0 10px #2196f3; }
  50% { transform: scale(1.03); box-shadow: 0 0 15px #2196f3, 0 0 25px #3f51b5; }
  100% { transform: scale(1); box-shadow: 0 0 5px #3f51b5, 0 0 10px #2196f3; }
`;

export default function StudentQuizPage({ student, onLogout, onSaveResult }) {
  const questions = [
    {
      id: 1,
      type: "mcq",
      question: "What is 5 + 7?",
      options: ["10", "11", "12", "13"],
      answer: "12",
      topic: "Math",
    },
    {
      id: 2,
      type: "text",
      question: "Name a programming language used in AI?",
      answer: "Python",
      topic: "Computer Science",
    },
    {
      id: 3,
      type: "mcq",
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Venus", "Mars", "Jupiter"],
      answer: "Mars",
      topic: "Science",
    },
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [strengths, setStrengths] = useState([]);
  const [weaknesses, setWeaknesses] = useState([]);
  const [results, setResults] = useState(null);

  const handleSubmit = () => {
    if (!userAnswer) {
      alert("Please select or enter an answer!");
      return;
    }

    const currentQuestion = questions[currentQ];
    const correct =
      userAnswer.toString().toLowerCase() ===
      currentQuestion.answer.toString().toLowerCase();

    if (correct) {
      setScore((prev) => prev + 1);
      setStrengths((prev) => [...prev, currentQuestion.topic]);
    } else {
      setWeaknesses((prev) => [...prev, currentQuestion.topic]);
    }

    setUserAnswer("");

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // mark quiz as finished
      setFinished(true);
    }
  };

  // ⬅️ Call onSaveResult only once after finishing
  useEffect(() => {
    if (finished) {
      const res = {
        score,
        total: questions.length,
        strengths,
        weaknesses,
      };
      setResults(res);

      if (onSaveResult) {
        onSaveResult(student, res);
      }
    }
  }, [finished]); // only run when quiz is finished

  if (finished && results) {
    return (
      <StudentDashboardPage
        student={student}
        results={results}
        onRetry={() => {
          setScore(0);
          setStrengths([]);
          setWeaknesses([]);
          setCurrentQ(0);
          setFinished(false);
          setResults(null);
        }}
        onLogout={onLogout}
      />
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 5,
        background: "linear-gradient(135deg, #e8f5e9, #e3f2fd, #ede7f6)",
      }}
    >
      <Container maxWidth="md">
        {/* Header */}
        <Typography
          variant="h4"
          align="center"
          sx={{ mb: 4, fontWeight: "bold", color: "#3f51b5" }}
        >
          Welcome, {student.name}! 🚀 Let’s Learn
        </Typography>

        {/* Progress Bar */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="body1" gutterBottom>
            Progress: {((currentQ / questions.length) * 100).toFixed(0)}%
          </Typography>
          <LinearProgress
            variant="determinate"
            value={(currentQ / questions.length) * 100}
            sx={{ height: 10, borderRadius: 5 }}
          />
        </Box>

        {/* Question Card */}
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 5,
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(10px)",
            mb: 4,
            animation: `${glowPulse} 3s infinite`,
          }}
        >
          <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
            Q{currentQ + 1}: {questions[currentQ].question}
          </Typography>

          {questions[currentQ].type === "mcq" ? (
            <RadioGroup
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
            >
              {questions[currentQ].options.map((opt, idx) => (
                <FormControlLabel
                  key={idx}
                  value={opt}
                  control={<Radio />}
                  label={opt}
                />
              ))}
            </RadioGroup>
          ) : (
            <TextField
              label="Your Answer"
              variant="outlined"
              fullWidth
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
            />
          )}
        </Paper>

        {/* Submit / Next Button */}
        <Box textAlign="center">
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              px: 5,
              py: 1.5,
              fontSize: "1.2rem",
              borderRadius: "50px",
              background: "linear-gradient(90deg, #43a047, #66bb6a)",
              color: "#fff",
              animation: `${glowPulse} 2s infinite`,
              "&:hover": {
                transform: "scale(1.1)",
                background: "linear-gradient(90deg, #66bb6a, #43a047)",
              },
            }}
          >
            {currentQ < questions.length - 1 ? "Next ➡️" : "Finish ✅"}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

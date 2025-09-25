import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Paper,
} from "@mui/material";
import { keyframes } from "@emotion/react";

const glowPulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 5px #3f51b5, 0 0 10px #2196f3; }
  50% { transform: scale(1.05); box-shadow: 0 0 20px #2196f3, 0 0 30px #3f51b5; }
  100% { transform: scale(1); box-shadow: 0 0 5px #3f51b5, 0 0 10px #2196f3; }
`;

export default function LoginPage({ onLogin }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = () => {
    if (!name || !role) {
      alert("Please enter your name and select a role.");
      return;
    }
    onLogin({ name, role });
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        background: "linear-gradient(135deg, #e0f7fa, #e3f2fd, #ede7f6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Decorative Background Shapes */}
      <Box
        sx={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle, #3f51b5, #2196f3)",
          top: 50,
          left: 50,
          filter: "blur(40px)",
          opacity: 0.4,
          animation: `${glowPulse} 6s infinite`,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "radial-gradient(circle, #ff4081, #f50057)",
          bottom: 80,
          right: 80,
          filter: "blur(40px)",
          opacity: 0.3,
          animation: `${glowPulse} 8s infinite`,
        }}
      />

      {/* Card */}
      <Container maxWidth="sm">
        <Paper
          elevation={12}
          sx={{
            p: 6,
            borderRadius: 6,
            textAlign: "center",
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(10px)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Typography
            variant="h3"
            sx={{
              mb: 4,
              fontWeight: "bold",
              color: "#3f51b5",
              textShadow: "2px 2px 6px rgba(0,0,0,0.2)",
            }}
          >
            Personalized Learning AI
          </Typography>

          {/* Input */}
          <TextField
            label="Enter your name"
            variant="outlined"
            fullWidth
            sx={{ mb: 3 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Role Selection */}
          <RadioGroup
            row
            value={role}
            onChange={(e) => setRole(e.target.value)}
            sx={{ mb: 4, justifyContent: "center" }}
          >
            <FormControlLabel
              value="Student"
              control={<Radio color="primary" />}
              label="Student"
            />
            <FormControlLabel
              value="Teacher"
              control={<Radio color="secondary" />}
              label="Teacher"
            />
          </RadioGroup>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            variant="contained"
            sx={{
              width: "60%",
              py: 1.5,
              fontSize: "1.2rem",
              fontWeight: "bold",
              background: "linear-gradient(90deg, #3f51b5, #2196f3)",
              color: "#fff",
              borderRadius: "50px",
              transition: "all 0.3s ease",
              animation: `${glowPulse} 3s infinite`,
              "&:hover": {
                transform: "scale(1.1)",
                background: "linear-gradient(90deg, #2196f3, #3f51b5)",
                boxShadow: "0px 0px 25px #2196f3",
              },
            }}
          >
            Enter
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

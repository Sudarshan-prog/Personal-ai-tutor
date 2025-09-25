import React from "react";
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  Grid,
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#3f51b5", "#66bb6a", "#ff7043", "#29b6f6"];

export default function StudentDashboardPage({ student, results, onRetry, onLogout }) {
  const { score, total, strengths, weaknesses } = results;

  // Data for chart
  const chartData = [
    { name: "Correct", value: score },
    { name: "Incorrect", value: total - score },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 5,
        background: "linear-gradient(135deg, #f3e5f5, #e8f5e9, #e3f2fd)",
      }}
    >
      <Container maxWidth="md">
        {/* Title */}
        <Typography
          variant="h4"
          align="center"
          sx={{ mb: 4, fontWeight: "bold", color: "#3f51b5" }}
        >
          🎉 Great Job, {student.name}!
        </Typography>

        <Grid container spacing={3}>
          {/* Score Breakdown */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: 4, textAlign: "center" }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
                Score Breakdown
              </Typography>
              <Typography variant="h6" color="primary">
                {score} / {total} correct
              </Typography>
              <Box sx={{ height: 200 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      outerRadius={80}
                      label
                    >
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>

          {/* Strengths & Weaknesses */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: 4 }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
                Analysis
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                ✅ Strengths:{" "}
                {strengths.length > 0 ? strengths.join(", ") : "N/A"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                ⚠️ Weaknesses:{" "}
                {weaknesses.length > 0 ? weaknesses.join(", ") : "N/A"}
              </Typography>
              <Typography variant="body1" color="secondary">
                📚 Suggested Topics: Practice Fractions, AI Basics
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Box sx={{ textAlign: "center", mt: 5 }}>
          <Button
            onClick={onRetry}
            variant="contained"
            sx={{
              mr: 2,
              px: 4,
              py: 1,
              borderRadius: "50px",
              background: "linear-gradient(90deg, #43a047, #66bb6a)",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            🔄 Try Again
          </Button>
          <Button
            onClick={onLogout}
            variant="contained"
            sx={{
              px: 4,
              py: 1,
              borderRadius: "50px",
              background: "linear-gradient(90deg, #f44336, #e53935)",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            🚪 Logout
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

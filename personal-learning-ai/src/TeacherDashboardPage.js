import React from "react";
import {
  Container,
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function TeacherDashboardPage({ teacher, students, onLogout }) {
  // Convert student results into chart data
  const classPerformance = students.map((s) => ({
    name: s.name,
    score: s.results?.score || 0,
  }));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 5,
        background: "linear-gradient(135deg, #fff3e0, #e1f5fe)",
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Typography
          variant="h4"
          align="center"
          sx={{ mb: 4, fontWeight: "bold", color: "#f57c00" }}
        >
          👩‍🏫 Welcome, {teacher.name}!
        </Typography>

        {/* Student Performance Table */}
        <Paper sx={{ p: 3, borderRadius: 4, mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Student Performance
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Score</b></TableCell>
                <TableCell><b>Strengths</b></TableCell>
                <TableCell><b>Weaknesses</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((s, idx) => (
                <TableRow key={idx}>
                  <TableCell>{s.name}</TableCell>
                  <TableCell>
                    {s.results ? `${s.results.score}/${s.results.total}` : "N/A"}
                  </TableCell>
                  <TableCell>
                    {s.results?.strengths?.length > 0
                      ? s.results.strengths.join(", ")
                      : "N/A"}
                  </TableCell>
                  <TableCell>
                    {s.results?.weaknesses?.length > 0
                      ? s.results.weaknesses.join(", ")
                      : "N/A"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Class Performance Chart */}
        <Paper sx={{ p: 3, borderRadius: 4, mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Class Performance
          </Typography>
          <Box sx={{ height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={classPerformance}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#29b6f6" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Paper>

        {/* AI Suggestions Placeholder */}
        <Paper sx={{ p: 3, borderRadius: 4, textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            🤖 AI Recommendations (coming soon)
          </Typography>
          <Typography variant="body1" color="text.secondary">
            - Focus extra classes on <b>Math</b> (most weaknesses detected). <br />
            - Encourage students to practice <b>AI Basics</b>. <br />
            - Provide remedial support for <b>Science fundamentals</b>.
          </Typography>
        </Paper>

        {/* Logout Button */}
        <Box sx={{ textAlign: "center", mt: 5 }}>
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

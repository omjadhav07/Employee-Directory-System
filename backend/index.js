import express from "express";
import employeeRoutes from "./routes/employee.js";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import connectDB from "./config/db.js";


const app = express();
const PORT = 3000;

connectDB();
app.use(cors());
app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/employees", employeeRoutes);
app.use("/auth", authRoutes);

// Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message
  });
});

// 404 Route (LAST)
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
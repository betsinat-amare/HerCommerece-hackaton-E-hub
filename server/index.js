import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from './src/routes/authRoutes.js'
import bootstrapRoutes from "./src/routes/bootstrapRoutes.js";
import adminRoutes from './src/routes/adminRoutes.js'
import materialRoutes from './src/routes/materialRoutes.js'
// import trackRoutes from "./src/routes/trackRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to eHub API!");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/bootstrap", bootstrapRoutes);
app.use("/api/admins", adminRoutes); 
app.use("/api/materials", materialRoutes);
// app.use("/api/tracks", trackRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

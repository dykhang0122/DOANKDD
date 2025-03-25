import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import morgan from "morgan";
import bodyParser from "body-parser";
import dotenv from "dotenv";

const app = express();
const port = process.env.PORT || 8000;

// API declaration
import adminRoute from "./src/routes/adminRouter.js";
import userRoute from "./src/routes/userRouter.js";
import employeeRoute from "./src/routes/employeeRouter.js";
import permissionRoute from "./src/routes/permissionRouter.js";
import authJwtRouter from "./src/routes/authJwtRouter.js";

dotenv.config();

app.use(bodyParser.json({ limit: "50mb" }));
app.use(cors());
app.use(morgan("common"));

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB connection lost:", err);
});

mongoose.connection.on("disconnected", () => {
  console.warn("⚠️ MongoDB disconnected. Trying to reconnect...");
});

// API Auth Check Token
app.use("/v1/auth", authJwtRouter);

// API User
app.use("/v1/user", userRoute);

// API Admin
app.use("/v1/admin", adminRoute);

// API Employee
app.use("/v1/employee", employeeRoute);

// API Permission
app.use("/v1/permission", permissionRoute);

app.listen(port, () => {
  console.log(`>> Server is running on port http://localhost:${port}/`);
});

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import morgan from "morgan";
import bodyParser from "body-parser";
import dotenv from "dotenv";

const app = express();
const port = process.env.PORT || 8000;

// Cron Job
import generateTodaySchedules from "./src/scripts/scheduleAutoService.js";
import "./src/cron/scheduleWorkJob.js";

// API declaration
import adminRoute from "./src/routes/humanResources/adminRouter.js";
import userRoute from "./src/routes/humanResources/userRouter.js";
import employeeRoute from "./src/routes/humanResources/employeeRouter.js";
import permissionRoute from "./src/routes/humanResources/permissionRouter.js";
import authJwtRouter from "./src/routes/authJwtRouter.js";
import deviceTemplateRoute from "./src/routes/deviceService/deviceTemplateRouter.js";
import serviceRouter from "./src/routes/deviceService/serviceRouter.js";
import partRouter from "./src/routes/deviceService/partRouter.js";
import partsInventoryRouter from "./src/routes/deviceService/partsInventoryRouter.js";
import deviceUserRouter from "./src/routes/deviceService/deviceUserRouter.js";
import appointmentsRouter from "./src/routes/repairScheduling/appointmentsRouter.js";
import employeeWorkRoute from "./src/routes/repairScheduling/employeeWorkRouter.js";
import repairStatusRouter from "./src/routes/repairScheduling/repairStatusRouter.js";
import availableTimeRouter from "./src/routes/repairScheduling/availableTimeRouter.js";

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

// Cron Job
(async () => {
  console.log("⏰ [CRON] Đang tạo lịch làm việc hôm nay...");
  await generateTodaySchedules();
})();

// API Auth Check Token
app.use("/v1/auth", authJwtRouter);

/* Api Human Resource */
// API Admin
app.use("/v1/admin", adminRoute);

// API User
app.use("/v1/user", userRoute);

// API Employee
app.use("/v1/employee", employeeRoute);

// API Permission
app.use("/v1/permission", permissionRoute);

/* API Repair Scheduling */

// API Appointments
app.use("/v1/appointments", appointmentsRouter);

// API Employee Work
app.use("/v1/employee-work", employeeWorkRoute);

// API Repair Status  Device
app.use("/v1/repair-status-device", repairStatusRouter);

/* Api Device Service */
// API Device User
app.use("/v1/device-user", deviceUserRouter);

// API Device Template
app.use("/v1/device-template", deviceTemplateRoute);

// API Service
app.use("/v1/service", serviceRouter);

// API Part
app.use("/v1/part", partRouter);

// API Parts Inventory
app.use("/v1/parts-inventory", partsInventoryRouter);

/* Personal Schedule API */
app.use("/v1/available-time", availableTimeRouter);

app.listen(port, () => {
  console.log(`>> Server is running on port http://localhost:${port}/`);
});

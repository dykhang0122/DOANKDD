import cron from "node-cron";
import generateTodaySchedules from "../scripts/scheduleAutoService.js";

// 🔁 Cron chạy lúc 00:05 mỗi ngày
cron.schedule("5 0 * * *", async () => {
  console.log("⏰ [CRON] Đang tạo lịch làm việc hôm nay...");
  await generateTodaySchedules();
});

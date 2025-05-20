// src/services/emailService.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // với port 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Template email HTML đơn giản
const templates = {
  registration: (name) => ({
    subject:
      "Chào mừng bạn đến với Website đặt lịch sửa chữa TechMate của chúng tôi!",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Cảm ơn bạn đã đăng ký tài khoản tại <b>TechMate</b>.</p>
        <p style="color:#444;font-size:16px;">Chúc bạn có trải nghiệm khám phá vui vẻ!</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://techmate.vn" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Khám phá TechMate</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu bạn không thực hiện đăng ký này, vui lòng bỏ qua email này.</div>
      </div>
    `,
  }),
  scheduleRepair: (name, datetime) => ({
    subject: "Xác nhận đặt lịch sửa chữa",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Chúng tôi đã nhận được yêu cầu sửa chữa của bạn.</p>
        <p style="color:#444;font-size:16px;"><b>Thời gian:</b> ${datetime}</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://techmate.vn/tra-cuu" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu bạn không thực hiện đặt lịch này, vui lòng bỏ qua email này.</div>
      </div>
    `,
  }),
  orderCancelled: (name, orderId) => ({
    subject: "Đơn đặt sửa chữa của bạn đã bị hủy",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn đã được hủy.</p>
        <p style="color:#444;font-size:16px;">Nếu có thắc mắc, vui lòng liên hệ chúng tôi qua email hoặc hotline.</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://techmate.vn/lien-he" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Liên hệ hỗ trợ</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Xin cảm ơn bạn đã sử dụng dịch vụ của TechMate.</div>
      </div>
    `,
  }),
  orderCompleted: (name, orderId) => ({
    subject: "Đơn đặt lịch sửa chữa đã hoàn thành",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn đã hoàn thành và không có bất kỳ sự cố nào.</p>
        <p style="color:#444;font-size:16px;">Cảm ơn bạn đã tin tưởng và sử dụng dịch vụ của TechMate!</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://techmate.vn/tra-cuu" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu có thắc mắc, vui lòng liên hệ chúng tôi.</div>
      </div>
    `,
  }),
};

export async function sendMail(to, templateName, ...args) {
  const { subject, html } = templates[templateName](...args);
  const mailOptions = {
    from: process.env.SMTP_USER,
    to,
    subject,
    html,
  };
  return transporter.sendMail(mailOptions);
}

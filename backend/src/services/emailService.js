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
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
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
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Liên hệ hỗ trợ</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Xin cảm ơn bạn đã sử dụng dịch vụ của TechMate.</div>
      </div>
    `,
  }),
  orderConfirmed: (name, orderId) => ({
    subject: "Đơn đặt lịch sửa chữa đã được xác nhận",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn đã được <b>xác nhận</b> và sẽ được tiến hành theo lịch trình đã chọn.</p>
        <p style="color:#444;font-size:16px;">Cảm ơn bạn đã tin tưởng và sử dụng dịch vụ của TechMate!</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu có thắc mắc, vui lòng liên hệ chúng tôi.</div>
      </div>
    `,
  }),
  inRepair: (name, orderId) => ({
    subject: "Đơn hàng của bạn đang được sửa chữa",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn hiện đang được tiến hành sửa chữa bởi đội ngũ kỹ thuật viên của chúng tôi.</p>
        <p style="color:#444;font-size:16px;">Chúng tôi sẽ cập nhật cho bạn khi có thay đổi tiếp theo.</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu có thắc mắc, vui lòng liên hệ chúng tôi.</div>
      </div>
    `,
  }),
  waitingForCustomer: (name, orderId) => ({
    subject: "Đơn hàng của bạn đang chờ xác nhận từ bạn",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn đang chờ xác nhận/thông tin bổ sung từ phía bạn. Vui lòng kiểm tra email hoặc liên hệ với chúng tôi để tiếp tục quá trình sửa chữa.</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu có thắc mắc, vui lòng liên hệ chúng tôi.</div>
      </div>
    `,
  }),
  completed: (name, orderId) => ({
    subject: "Đơn hàng của bạn đã hoàn thành",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn đã được hoàn thành. Cảm ơn bạn đã tin tưởng và sử dụng dịch vụ của TechMate!</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
        </div>
        <div style="margin-top:32px;font-size:13px;color:#888;text-align:center;">Nếu có thắc mắc, vui lòng liên hệ chúng tôi.</div>
      </div>
    `,
  }),
  checking: (name, orderId) => ({
    subject: "Đơn hàng của bạn đang chờ kiểm tra ban đầu",
    html: `
      <div style="max-width:520px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e0e0e0;padding:32px 24px;font-family:sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:32px;font-weight:bold;color:#8f5cf7;">Tech<span style='color:#4fc3f7;'>Mate</span></span>
        </div>
        <h2 style="color:#333;margin-bottom:8px;">Xin chào ${name},</h2>
        <p style="color:#444;font-size:16px;">Đơn đặt lịch sửa chữa <b>#${orderId}</b> của bạn đã được tiếp nhận và đang chờ kiểm tra ban đầu bởi kỹ thuật viên của chúng tôi.</p>
        <p style="color:#444;font-size:16px;">Chúng tôi sẽ liên hệ lại với bạn khi có kết quả kiểm tra.</p>
        <div style="margin-top:32px;text-align:center;">
          <a href="https://github.com/MT-KS-04" style="display:inline-block;padding:10px 28px;background:#8f5cf7;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;font-size:16px;">Xem chi tiết đơn hàng</a>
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

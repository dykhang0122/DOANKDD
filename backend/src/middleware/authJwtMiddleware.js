import { verifyAccessToken, verifyRefreshToken } from "../utils/jwt.js";

/**
 * Middleware: checkAccessToken
 * - Dùng để bảo vệ các route yêu cầu người dùng đã đăng nhập
 * - AccessToken được gửi qua header: Authorization: Bearer <token>
 */
const checkAccessToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access token not found" });
  }

  try {
    // Xác minh token bằng secretKey
    const payload = verifyAccessToken(token);

    // Gán thông tin user vào request để controller dùng
    req.user = payload;
    next();
  } catch (error) {
    // Trả lỗi nếu token không hợp lệ hoặc đã hết hạn
    res.status(403).json({ message: "Invalid token" });
  }
};

/**
 * Middleware: checkRefreshToken
 * - Dùng khi cần tạo accessToken mới từ refreshToken
 * - RefreshToken cũng được gửi qua header
 */
const checkRefreshToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Refresh token not found" });
  }

  try {
    // Xác minh refreshToken bằng refreshKey
    const payload = verifyRefreshToken(token);

    // Gán user vào request để controller dùng tạo accessToken mới
    req.user = payload;
    next();
  } catch (error) {
    res.status(403).json({ message: "Invalid refresh token" });
  }
};

export { checkAccessToken, checkRefreshToken };

import Permission from "../models/humanResources/permissions.model.js";

const checkPermission = (...requiredPermissions) => {
  return async (req, res, next) => {
    try {
      // Lấy thông tin role và permissions từ database
      const userPermission = await Permission.findById(req.user?.role);

      if (!userPermission) {
        return res.status(403).json({
          message: "Permission denied - Role not found in database",
          currentRole: req.user?.role,
        });
      }

      // Nếu là admin, cho phép truy cập
      if (userPermission.role === "admin") return next();

      // Kiểm tra người dùng có đầy đủ quyền yêu cầu không
      const hasPermission = requiredPermissions.every((p) =>
        userPermission.permissions.includes(p)
      );

      if (!hasPermission) {
        return res.status(403).json({
          message: "Permission denied",
          required: requiredPermissions,
          current: userPermission.permissions,
        });
      }

      next();
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error checking permissions", error: error.message });
    }
  };
};

const checkRole = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      // Lấy thông tin role từ database
      const userPermission = await Permission.findById(req.user?.role);

      if (!userPermission) {
        return res.status(403).json({
          message: "Access denied - Role not found in database",
          currentRole: req.user?.role,
          requiredRoles: allowedRoles,
        });
      }

      const userRole = userPermission.role.toLowerCase();

      if (!allowedRoles.some((role) => role.toLowerCase() === userRole)) {
        return res.status(403).json({
          message: "Access denied (role)",
          currentRole: userRole,
          requiredRoles: allowedRoles,
        });
      }

      next();
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error checking role", error: error.message });
    }
  };
};

export { checkPermission, checkRole };

const checkPermission = (...requiredPermissions) => {
  return (req, res, next) => {
    // Bỏ qua nếu là admin
    if (req.user?.role === "admin") return next();

    const userPermissions = req.user?.permissions || [];

    // Kiểm tra người dùng có đầy đủ quyền yêu cầu không
    const hasPermission = requiredPermissions.every((p) =>
      userPermissions.includes(p)
    );

    if (!hasPermission) {
      return res.status(403).json({ message: "Permission denied" });
    }

    next();
  };
};

const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    const role = req.user?.role;

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ message: "Access denied (role)" });
    }

    next();
  };
};

export { checkPermission, checkRole };

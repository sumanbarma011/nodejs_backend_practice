export const authRole = (...role) => {
  return (req, res, next) => {
    const userRole = req.user.role;
    if (!role.includes(userRole)) {
      res.status(401).json({ message: "Access denied for this role" });
    } else {
      next();
    }
  };
};

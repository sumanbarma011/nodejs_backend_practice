import roleModel from "../models/role.model.js";
export const authPremiss = (permission) => {
  return async (req, res, next) => {
    const role = await req.user.role;
    await roleModel
      .findOne({ name: role })
      .then((role) => {
        if (role.permission.includes(permission)) {
          next();
        } else {
          res.status(401).json({ message: "Access denied for this role" });
        }
      })
      .catch((err) => {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
      });
  };
};

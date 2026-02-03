import joi from "joi";

export const validateUser = (req, res, next) => {
  console.log("=================");

  const { name, email, password, dateOfBirth, address, gender, role } =
    req.body;

  if (name.length < 3 && name.trim() == "") {
    res.status(400).json({
      success: false,
      message: "Name must be at least 3 characters long",
    });
  }
  console.log("=================");

  if (name.charAt(0).toUpperCase() != name.charAt(0)) {
    res.status(400).json({
      success: false,
      message: "Name must start with an uppercase letter",
    });
  }
  if (!isNaN(name)) {
    res.status(400).json({
      success: false,
      message: "Name must be string",
    });
  }

  //email validation
  let regExp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$";
  if (!email.match(regExp)) {
    res.status(400).json({ success: false, message: "Invalid email format" });
  }

  next();
};
const postSchema = joi.object({
  title: joi.string().min(3).max(20).required(),
  description: joi.string().min(3).max(300).required(),
  postedBy: joi.string().required(),
});
export const validatePost = (req, res, next) => {
  try {
    console.log("validate post ======");

    console.log(req.body);

    const val = postSchema.validate(req.body);
    if (val.error) {
      return res
        .status(400)
        .json({ success: false, message: val.error.details[0].message });
    }
    next();
  } catch (error) {
    console.log("error occured", error);
  }
};

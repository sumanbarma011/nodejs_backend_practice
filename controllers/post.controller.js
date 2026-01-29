import mongoose from "mongoose";
import postModel from "../models/post.models.js";
// import userModel from "../models/user.models.js";
const postModelData = {};
postModelData.getPosts = async (req, res) => {
  try {
    const posts = await postModel.find({});
    console.log("=======================");

    if (posts) {
      res
        .status(200)
        .json({ message: "Data is fetched successfully", data: posts });
    } else {
      res.status(404).json({ message: "data not fetched" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "something went wrong" });
  }
};
postModelData.fetchPosts = async (req, res) => {
  try {
    const { title, description, postedBy } = req.body;
    console.log(req.body);

    if (!title || !description || !postedBy) {
      res.status(409).json({ message: "All fields are required" });
    }
    const newPost = await postModel.create({ title, description, postedBy });
    console.log("================");
    console.log(newPost);

    if (newPost) {
      res
        .status(200)
        .json({ message: "Data is fetched successfully", data: newPost });
    } else {
      res
        .status(500)
        .json({ message: error.message || "something went wrong" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "something went wrong" });
  }
};

export default postModelData;

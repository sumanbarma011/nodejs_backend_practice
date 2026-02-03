import express from "express";
import postModelData from "../controllers/post.controller.js";
import { validatePost } from "../middleware/validation.js";
const routersPost = express.Router();
routersPost.get("/", postModelData.getPosts);
routersPost.post("/", validatePost, postModelData.fetchPosts);

export default routersPost;

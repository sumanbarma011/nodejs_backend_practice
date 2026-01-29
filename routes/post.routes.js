import express from "express";
import postModelData from "../controllers/post.controller.js";
const routersPost = express.Router();
routersPost.get("/", postModelData.getPosts);
routersPost.post("/", postModelData.fetchPosts);

export default routersPost;

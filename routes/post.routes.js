const express = require("express");
const router = express.Router();

const {
    createPost,
    deletePost,
    getPostDetails,
    getPostsCommentCount
} = require("../controllers/post.controller");

router.post("/", createPost);
router.delete("/:postId", deletePost);
router.get("/details", getPostDetails);
router.get("/comment-count", getPostsCommentCount);

module.exports = router;

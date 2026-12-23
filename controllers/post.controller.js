const { Post, User, Comment } = require("../models/associations");
const sequelize = require("../config/database");

exports.createPost = async (req, res) => {
    try {
        const { title, content, userId } = req.body;
        const post = new Post({
            title,
            content,
            userId
        });

        await post.save();
        res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// delete post
exports.deletePost = async (req, res) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;

        const post = await Post.findByPk(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.userId !== Number(userId)) {
            return res.status(403).json({
                message: "You are not the owner of this post"
            });
        }

        await post.destroy();

        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get post details with user and comments
exports.getPostDetails = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ["id", "title"],
            include: [
                {
                    model: User,
                    attributes: ["id", "name"]
                },
                {
                    model: Comment,
                    attributes: ["id", "content"]
                }
            ]
        });

        res.status(200).json(posts);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// get posts with comment count
exports.getPostsCommentCount = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: [
                "id",
                "title",
                [
                    sequelize.literal(`(
                        SELECT COUNT(*)
                        FROM Comments
                        WHERE Comments.postId = Post.id
                    )`),
                    "commentCount"
                ]
            ]
        });

        res.status(200).json(posts);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
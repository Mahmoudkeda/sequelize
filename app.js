const express = require("express");
const sequelize = require("./config/database");

require("./models/associations");

const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");
const commentRoutes = require("./routes/comment.routes");
const { getUserById } = require("./controllers/user.controller");

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.get("/user/:id", getUserById);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log("Database connection established successfully.");

        await sequelize.sync();
        console.log("All tables created successfully.");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (error) {
        console.error("Error:", error);
    }
}

startServer();
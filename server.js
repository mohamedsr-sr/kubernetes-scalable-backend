const express = require("express");
const app = express();

app.use(express.json());

let posts = [
{ id: 1, title: "First Post" },
{ id: 2, title: "Second Post" }
];

app.get("/", (req, res) => {
res.send("API is running");
});

app.get("/posts", (req, res) => {
res.json(posts);
});

// 👇 ده اللي ناقص عندك
app.post("/posts", (req, res) => {
const newPost = {
    id: posts.length + 1,
    title: req.body.title,
    content: req.body.content
};

posts.push(newPost);

res.status(201).json(newPost);
});

app.listen(3000, () => {
console.log("Server running on port 3000");
});
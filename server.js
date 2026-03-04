const express = require("express");
const app = express();

app.use(express.static(__dirname));

// 5MB chunk (safe size)
app.get("/download", (req, res) => {
    const size = 5 * 1024 * 1024;
    const buffer = Buffer.alloc(size);
    res.send(buffer);
});

// Ping route
app.get("/ping", (req, res) => {
    res.sendStatus(200);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
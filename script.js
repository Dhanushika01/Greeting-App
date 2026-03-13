const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); // This finds your HTML/CSS inside the public folder

app.post("/greet", (req, res) => {
    const name = req.body.name;
    res.redirect(`/hello?name=${name}`);
});

app.get("/hello", (req, res) => {
    const name = req.query.name;
    res.send(`
        <body style="background-color: #1a1a2e; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif;">
            <div style="background-color: #242444; padding: 40px; border-radius: 20px; text-align: center; width: 350px;">
                <h1 style="color: #a29bfe;">Hello, ${name}!</h1>
                <a href="/" style="color: #b2bec3; text-decoration: none;">Go Back</a>
            </div>
        </body>
    `);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
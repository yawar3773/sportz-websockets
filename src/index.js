import express from "express";

const app = express();
const port = 8000;

app.use(express.json());

app.get('/',(req, res) => {
    res.send("Hello from the Express Server");
})

app.listen(port ,() => {
    console.log("server is running on Port 8000");
});
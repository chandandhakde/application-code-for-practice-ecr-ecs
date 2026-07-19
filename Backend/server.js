const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Backend is running successfully.");
});

app.get("/enhance", (req, res) => {

    res.json({
        project: "Cloud DevSecOps",
        environment: "AWS ECS",
        status: "SUCCESS",
        version: "1.0",
        time: new Date()
    });

});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});
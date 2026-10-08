const express = require("express");
const cors = require("cors");

const authRoutes = 
require("./routes/authRoutes");
const Applicationroutes =
    require("./routes/applicationRoutes");

const errorHandler =
    require("./utils/errorHandler");

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    console.log("HOME ROUTE IS WORKING");

    res.json({
        message: "Job Application Tracker API"
    });
});
app.use(
    "/api/applications",
    Applicationroutes
);

app.use(errorHandler);

module.exports = app;
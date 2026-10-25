require("node:dns").setServers(["1.1.1.1", "8.8.8.8"]);
require("dotenv").config();

const express = require("express");
const workoutRoutes = require("./routes/workout");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use("/api/workouts", workoutRoutes);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(
        `Connected to MongoDB and server is running on port ${process.env.PORT}`,
      );
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

const express = require("express");
const {
  createWorkout,
  getAllWorkouts,
  getWorkout,
  deleteWorkout,
  updateWorkout
} = require("../controllers/workoutsController");
const router = express.Router();

// get all workouts
router.get("/", getAllWorkouts);
// get a specific workout
router.get("/:id", getWorkout);
// create a new workout
router.post("/", createWorkout);
// update a workout
router.patch("/:id", updateWorkout);
// delete a workout
router.delete("/:id", deleteWorkout);

module.exports = router;

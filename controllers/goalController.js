const Goal = require("../models/Goal");

const createGoal = async (req, res) => {
  const goal = await Goal.create({
    title: req.body.title,
    user: req.user
  });

  res.status(201).json(goal);
};

const getGoals = async (req, res) => {
  const goals = await Goal.find({ user: req.user });
  res.json(goals);
};

const updateGoal = async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    return res.status(404).json({ message: "Goal not found" });
  }

  goal.title = req.body.title || goal.title;
  goal.completed = req.body.completed ?? goal.completed;

  const updatedGoal = await goal.save();
  res.json(updatedGoal);
};

const deleteGoal = async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (!goal) {
    return res.status(404).json({ message: "Goal not found" });
  }

  await goal.deleteOne();
  res.json({ message: "Goal deleted" });
};

module.exports = {
  createGoal,
  getGoals,
  updateGoal,
  deleteGoal
};
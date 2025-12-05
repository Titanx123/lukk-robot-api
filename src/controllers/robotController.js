const Robot = require('../models/Robot');

exports.registerRobot = async (req, res) => {
  try {
    const robot = new Robot({ ...req.body, status: { ...req.body.status } });
    await robot.save();
    res.status(201).json(robot);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const robot = await Robot.findOneAndUpdate(
      { robotId: req.params.id },
      { 
        $set: { 'status': req.body.status },
        $push: { logs: { ...req.body.log } }
      },
      { new: true }
    );
    if (!robot) return res.status(404).json({ error: 'Robot not found' });
    res.json(robot);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllRobots = async (req, res) => {
  const robots = await Robot.find({}, '-logs');
  res.json(robots);
};

exports.getRobot = async (req, res) => {
  const robot = await Robot.findOne({ robotId: req.params.id });
  if (!robot) return res.status(404).json({ error: 'Robot not found' });
  res.json(robot);
};

exports.addLog = async (req, res) => {
  const robot = await Robot.findOneAndUpdate(
    { robotId: req.params.id },
    { $push: { logs: req.body } },
    { new: true }
  );
  if (!robot) return res.status(404).json({ error: 'Robot not found' });
  res.json(robot.logs.slice(-1)[0]);
};

const express = require('express');
const router = express.Router();
const robotCtrl = require('../controllers/robotController');

router.post('/', robotCtrl.registerRobot);                    // POST /api/robots
router.get('/', robotCtrl.getAllRobots);                      // GET /api/robots
router.get('/:id', robotCtrl.getRobot);                       // GET /api/robots/R123
router.patch('/:id/status', robotCtrl.updateStatus);          // PATCH /api/robots/R123/status
router.post('/:id/logs', robotCtrl.addLog);                   // POST /api/robots/R123/logs

module.exports = router;

const express = require('express'); 

const {adminDashboard} = require('../controllers/dashController');
const {authenticateToken, authorizeRole} = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/admin', authenticateToken, authorizeRole('admin'), adminDashboard);

module.exports = router;
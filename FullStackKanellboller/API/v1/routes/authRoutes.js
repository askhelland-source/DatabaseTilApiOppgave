const express = require('express');
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    register,
    login
} = require('../controllers/authController');


router.post('/register', register); 
router.post('/login', login);
router.get('/',  getAllUsers);
router.get('/:id',getUserById);
router.put('/:id',  updateUser);
router.delete('/:id',  deleteUser);


module.exports = router;
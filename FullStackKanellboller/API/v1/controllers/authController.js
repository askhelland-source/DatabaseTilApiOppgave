const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../data/db');
const { get } = require('../routes/recipeRoutes');

//Register and login, logout, make user, delete user, update user

const SECRET_KEY = process.env.SECRET_KEY; 

const register = async (req, res) => {

    const {Username, Password, Role} = req.body

    try {
        
        //Hash the password
        const hashedPassword = await bcrypt.hash(Password, 10);

        const [results] = await pool.query('INSERT INTO user (Username, Password, Role) VALUES (?,?,?)', [Username, hashedPassword, Role]);

        res.status(201).json({
            id: results.insertId,
            Username,
            Password,
            Role
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({error: 'Internal server error'});
    }
};




const login = async (req, res) => {
    const {Username, Password} = req.body;

    try {
        const [results] = await pool.query('SELECT * FROM user WHERE Username = ?', [Username]);

        const user = results[0];

        // Check if user exits and password is correct 
        if (!user || !(await bcrypt.compare(Password, user.Password))) {
            return res.status(401).json({error: 'Invalid credentials'});
        }

        // Generate JWT token
        const token = jwt.sign({Username: user.Username, Role : user.Role}, SECRET_KEY, {expiresIn: '10m'});
        res.status(200).json({token});
    
    }    catch (error) {
        console.error(error);
        res.status(500).json({error: 'Internal server error'});
    }
};





    const getAllUsers = async (req, res) => {
    try {
        const [results] = await pool.query(
            'SELECT * FROM recipe_db.user'
        );

        res.status(200).json(results);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const [results] = await pool.query(
            'SELECT * FROM recipe_db.user WHERE UserID = ?',
            [id]
        );

        if (results.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(results[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};


const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { Username, Password, Role } = req.body;

        let hashedPassword = Password;

        if (Password) {
            const bcrypt = require('bcrypt');
            hashedPassword = await bcrypt.hash(Password, 10);
        }

        const [result] = await pool.query(
            `UPDATE user
             SET Username = ?, Role = ?, Password = ?
             WHERE UserID = ?`,
            [Username, Role, hashedPassword, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User updated" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};


const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await pool.query(
            'DELETE FROM user WHERE UserID = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};



module.exports = {register, login, getAllUsers, getUserById, updateUser, deleteUser};
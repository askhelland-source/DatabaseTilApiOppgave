const express = require('express');
const pool = require('../data/db');



const getAllRecipes = async (req, res) => {
    try {
        const [results] = await pool.query('SELECT * FROM recipe');
        res.status(200).json(results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getrecipebyname = async (req, res) => {
    try {
        const { name } = req.params;

        const [results] = await pool.query(
            'SELECT * FROM recipe WHERE Name = ?',
            [name]
        );

        if (results.length === 0) {
            return res.status(404).json({ message: 'Recipe not found' });
        }

        res.status(200).json(results[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const createRecipe = async (req, res) => {
    try {
        const { Name, TimeUsage, Portions, Description } = req.body;

        if (!Name || !TimeUsage || !Portions || !Description) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const [result] = await pool.query(
            `INSERT INTO recipe (Name, TimeUsage, Portions, Description)
             VALUES (?, ?, ?, ?)`,
            [Name, TimeUsage, Portions, Description]
        );

        res.status(201).json({
            message: "Recipe created",
            idRecipe: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const updateRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const { Name, TimeUsage, Portions, Description } = req.body;

        const [result] = await pool.query(
            `UPDATE recipe
             SET Name = ?, TimeUsage = ?, Portions = ?, Description = ?
             WHERE idRecipe = ?`,
            [Name, TimeUsage, Portions, Description, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json({ message: "Recipe updated" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const deleteRecipe = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await pool.query(
            `DELETE FROM recipe WHERE idRecipe = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json({ message: "Recipe deleted" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};


module.exports = {
    getAllRecipes,
    getrecipebyname,
    createRecipe,
    updateRecipe,
    deleteRecipe
};
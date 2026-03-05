const express = require('express');

const {getAllRecipes,getrecipebyname,createRecipe,updateRecipe,deleteRecipe} = require('../controllers/RecipeController');

const router = express.Router();

// Define routes

router.get('/', getAllRecipes);
router.get('/:name', getrecipebyname);
router.post('/', createRecipe);
router.put('/:id', updateRecipe);
router.delete('/:id', deleteRecipe);

module.exports = router;
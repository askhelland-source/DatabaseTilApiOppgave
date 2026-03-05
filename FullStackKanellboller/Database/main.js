const {fetchRecipe, fetchSingleRecipe, AddRecipe, UpdateRecipe, deleteStudent} = require('./db');

async function main() {
    //const recipeDeleted = await deleteStudent(6);
    //console.log(recipeDeleted);

    //const update = await UpdateRecipe(6, "Ikke nye kanellboller", "51", "67", "Lett kanellboller");
    //console.log(update);

    const newRecipe = await AddRecipe("NyeKanellboller", "15", "4", "Lett kanellboller");
    console.log(newRecipe);

    //const recipes = await fetchRecipe();
    //console.log(recipes);

    //const singleRecipe = await fetchSingleRecipe("Lett Kanellboller");
    //console.log(singleRecipe);
}

main();
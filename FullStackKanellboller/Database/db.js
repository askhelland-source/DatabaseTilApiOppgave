const mysql = require('mysql2/promise');

// 1. koble til Database

// 2. Hente Data fra Databasen

// 3. Returnere data og Close Connection



async function fetchRecipe() {
    try {

        // SIKKERHETS HULL
        const Connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'Skole123',
            database: 'recipe_db'
        });

        // SIKKERHETS HULL 

        console.log('Connected to database');

        //Execute Query
        const [results, fields] = await Connection.execute(
            'SELECT * FROM recipe_db.recipe;'
        )

        console.log(fields);

        //Close Connection
         await Connection.end();

         return results;

    } catch (error) {
        console.error(error);
    }
}








async function fetchSingleRecipe(name) {
    try {

        // SIKKERHETS HULL
        const Connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'Skole123',
            database: 'recipe_db'
        });

        // SIKKERHETS HULL 

       console.log('Connected to database');

      //Execute Query
        const [results] = await Connection.execute(
            'SELECT * FROM recipe_db.recipe WHERE name = ?;',
            [name]
        )


        //Close Connection
         await Connection.end();

         return results[0];

    } catch (error) {
        console.error(error);
    }
}




async function AddRecipe(Name, TimeUsage, Portions, Descriptions){
    try {
    // SIKKERHETS HULL
    const Connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'Skole123',
        database: 'recipe_db'
    });

    console.log('Connected to database');

    // SIKKERHETS HULL

    //Execute Query
    const [results] = await Connection.execute(
        'INSERT INTO recipe_db.recipe (Name, TimeUsage, Portions, Description) VALUES (?,?,?,?);',
        [Name, TimeUsage, Portions, Descriptions]
    );

    //Close Connection
    await Connection.end();

    return results;

} catch (error) {
    console.error(error);
}

}




async function UpdateRecipe(idRecipe, Name, TimeUsage, Portions, Descriptions){
    try {
    // SIKKERHETS HULL
    const Connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'Skole123',
        database: 'recipe_db'
    });

    console.log('Connected to database');

    // SIKKERHETS HULL

    //Execute Query
    const [results] = await Connection.execute(
        'UPDATE recipe_db.recipe SET Name = ?, TimeUsage = ?, Portions = ?, Description = ? WHERE idRecipe = ?;',
        [Name, TimeUsage, Portions, Descriptions, idRecipe]
    );

    //Close Connection
    await Connection.end();

    return results;

} catch (error) {
    console.error(error);
}

}



async function deleteStudent(idRecipe){
    try {
    // SIKKERHETS HULL
    const Connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'Skole123',
        database: 'recipe_db'
    });

    console.log('Connected to database');

    // SIKKERHETS HULL

    //Execute Query
    const [results] = await Connection.execute(
        'DELETE FROM recipe_db.recipe WHERE idRecipe = ?;',
        [idRecipe]
    );

    //Close Connection
    await Connection.end();

    return results;

} catch (error) {
    console.error(error);
}

}

module.exports = {fetchRecipe, fetchSingleRecipe, AddRecipe, UpdateRecipe, deleteStudent};

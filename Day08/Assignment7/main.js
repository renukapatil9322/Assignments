const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

async function main()
 {
    try
     {
        const db = await mysql.createConnection({
            port: process.env.DB_PORT,
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });


        console.log('Database connected');

        const [rows, cols] = await db.execute("SELECT * FROM users")
        // display all records one by one using loop
        for (let i = 0; i < rows.length; i++)
        {
            console.log(rows[i])
        }
        console.log("---------------------------------------")
        console.log(cols)

        for (let i = 0; i < rows.length; i++)
        {
            console.log(rows[i].name);
        }
        // close the db connection
        await db.end()
    }
    catch(err)
{
    console.log("ERROR:", err);
}
}

main()
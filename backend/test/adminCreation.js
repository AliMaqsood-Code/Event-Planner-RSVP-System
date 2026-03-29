require('dotenv').config();
const pool = require('../config/db');
const { hashPassword } = require('../utils/hashing');
// This script is used to create an admin user in the database. It takes name, email, and password as command line arguments, hashes the password, and inserts the new admin user into the users table.

const createAdmin = async () => {
    try {
        // Get arguments from command line
        const args = process.argv.slice(2);
        
        if (args.length < 3) {
            console.error('Usage: node adminCreation.js <name> <email> <password>');
            console.error('Example: node adminCreation.js "John Doe" "john@example.com" "password123"');
            process.exit(1);
        }
        
        // Check if environment variables are set
        if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_NAME) {
            console.error('Error: Database environment variables are not set correctly');
            console.error('Make sure .env file exists in the backend directory with DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME');
            process.exit(1);
        }

        const name = args[0];
        const email = args[1];
        const password = args[2];

        // Validate inputs
        if (!name || !email || !password) {
            console.error('Error: Name, email, and password are required');
            process.exit(1);
        }

        // Hash the password
        console.log('Hashing password...');
        const hashedPassword = await hashPassword(password);

        // Insert admin user into database
        console.log('Creating admin user in database...');
        const query = 'INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING id, name, email, created_at';
        const result = await pool.query(query, [name, email, hashedPassword]);

        console.log('Admin user created successfully!');
        console.log('Admin Details:', result.rows[0]);

        // Close the connection
        await pool.end();
        process.exit(0);

    } catch (error) {
        console.error('Error creating admin user:', error.message);
        await pool.end();
        process.exit(1);
    }
};

createAdmin();

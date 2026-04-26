import { Pool } from 'pg';

// Create a pool instance using the connection string from .env
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Global query function
 * @param {string} text - The SQL query
 * @param {any[]} params - The values to inject safely
 */
export const query = (text, params) => pool.query(text, params);

/*
EXPLANATION:
- Pool: Keeps several database connections open (idle) so we don't have to wait 
  to connect every time a user refreshes the page.
- query(): A helper function that executes SQL. Using 'params' prevents 
  SQL Injection attacks by separating the query from the user-provided data.
*/



// -- Create the 'users' table to store account information
// CREATE TABLE IF NOT EXISTS users (
//     id SERIAL PRIMARY KEY,              -- Auto-incrementing unique identifier
//     email TEXT UNIQUE NOT NULL,         -- Unique email (no two users can have the same email)
//     password TEXT NOT NULL,             -- Hashed password for security
//     created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP -- Track when user joined
// );

// -- Create the 'todos' table linked to users
// CREATE TABLE IF NOT EXISTS todos (
//     id SERIAL PRIMARY KEY,              -- Unique ID for each task
//     user_id INTEGER REFERENCES users(id) ON DELETE CASCADE, -- Links todo to a specific user
//     task TEXT NOT NULL,                 -- The actual task description
//     completed BOOLEAN DEFAULT FALSE,    -- Completion status (defaults to incomplete)
//     created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP -- Track task creation date
// );

/* 
EXPLANATIONS:
- SERIAL: Automatically handles the ID numbering (1, 2, 3...).
- REFERENCES users(id): This is a Foreign Key. It ensures that every todo must belong to a 
  valid user. If a user doesn't exist, you can't add a todo for them.
- ON DELETE CASCADE: If a user is deleted, all their todos will be automatically deleted 
  by PostgreSQL. No "orphan" data remains.
- TIMESTAMP WITH TIME ZONE: Stores time accurately across different regions.
*/

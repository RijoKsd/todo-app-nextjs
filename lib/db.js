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

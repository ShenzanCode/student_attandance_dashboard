import 'dotenv/config';// Load environment variables from .env file
const { defineConfig } = require('drizzle-kit');

module.exports = defineConfig({
  out: './drizzle',             // Directory for migration files
  schema: './utils/schema.js', // Path to your schema
  dialect: 'mysql',             // Specify the dialect (MySQL)
  dbCredentials: {
    url: process.env.DATABASE_URL, // Use the DATABASE_URL environment variable
  },
});

const fs = require('fs');
const path = require('path');
const pool = require('../config/database');

const initDatabase = async () => {
  const client = await pool.connect();

  try {
    console.log('🔄 Initializing database...');

    // Read and execute schema file
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    await client.query(schema);

    console.log('✅ Database schema created successfully!');
    console.log('✅ Database initialized!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
};

initDatabase();

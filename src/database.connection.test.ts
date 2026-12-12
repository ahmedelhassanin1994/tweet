import { createConnection } from 'typeorm';

async function testDatabaseConnection() {
  try {
    const connection = await createConnection({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'nestjs',
      entities: [],
      synchronize: true,
    });

    console.log('✅ Database connection successful!');
    console.log('Connection name:', connection.name);
    console.log('Database:', connection.options.database);

    await connection.close();
    console.log('✅ Connection closed successfully');
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error(error);
    process.exit(1);
  }
}

testDatabaseConnection();

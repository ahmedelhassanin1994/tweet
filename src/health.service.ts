import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class HealthService {
  constructor(private dataSource: DataSource) {}

  async checkDatabaseHealth(): Promise<{ status: string; database: string }> {
    try {
      await this.dataSource.query('SELECT 1');
      return {
        status: 'Database connection is healthy',
        database: 'nestjs',
      };
    } catch (error) {
      throw new Error('Database connection failed: ' + error.message);
    }
  }
}

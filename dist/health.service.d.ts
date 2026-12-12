import { DataSource } from 'typeorm';
export declare class HealthService {
    private dataSource;
    constructor(dataSource: DataSource);
    checkDatabaseHealth(): Promise<{
        status: string;
        database: string;
    }>;
}

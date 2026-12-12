import { HealthService } from './health.service';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    getDatabaseHealth(): Promise<{
        status: string;
        database: string;
    }>;
}

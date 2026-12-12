import { registerAs } from '@nestjs/config';

export default registerAs('appConfig', () => ({
    environment: {
        environment: process.env.NODE_ENV || 'production',
        name:'Test'
    },
}))

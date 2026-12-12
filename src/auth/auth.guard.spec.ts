import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  it('should be defined', () => {
    const jwtService = { verifyAsync: jest.fn() } as unknown as JwtService;
    const authConfigration = { secret: 'test-secret' } as any;

    expect(new AuthGuard(jwtService, authConfigration)).toBeDefined();
  });
});

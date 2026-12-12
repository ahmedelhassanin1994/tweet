import { envValidationSchema } from './env.validation';

describe('envValidationSchema', () => {
  it('uses JWT_SECRET as a fallback for SECRET_KEY', () => {
    const { value, error } = envValidationSchema.validate({
      JWT_SECRET: 'fallback-secret',
    });

    expect(error).toBeUndefined();
    expect(value.SECRET_KEY).toBe('fallback-secret');
  });
});

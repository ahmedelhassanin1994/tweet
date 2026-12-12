import { BcryptProvider } from './bcrypt.provider';

describe('BcryptProvider', () => {
  let provider: BcryptProvider;

  beforeEach(() => {
    provider = new BcryptProvider();
  });

  it('hashes and verifies passwords', async () => {
    const password = 'super-secret-password';

    const hashed = await provider.hashPassword(password);

    expect(hashed).not.toEqual(password);
    await expect(provider.comparePassword(password, hashed)).resolves.toBe(true);
    await expect(provider.comparePassword('wrong-password', hashed)).resolves.toBe(false);
  });
});

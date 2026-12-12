import { HashingProvider } from './hashing.provider';
export declare class BcryptProvider extends HashingProvider {
    hashPassword(password: string | Buffer): Promise<string>;
    comparePassword(password: string | Buffer, hashedPassword: string): Promise<boolean>;
}

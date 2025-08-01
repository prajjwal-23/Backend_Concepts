// JWT helper
import jwt from 'jsonwebtoken';
import { JWT_EXPIRES_IN, JWT_SECRET } from './constants';
import { UserPayload } from './types';


export const signToken = (payload: UserPayload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export const verifyToken = (token: string): UserPayload | null => {
    try {
        return jwt.verify(token, JWT_SECRET) as UserPayload;
    } catch (error) {
        return null;
    }
}
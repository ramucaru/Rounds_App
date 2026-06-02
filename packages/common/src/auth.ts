import jwt from 'jsonwebtoken';
import type { JwtPayload, SignOptions } from 'jsonwebtoken';
export interface AuthPrincipal { sub: string; phoneNumber?: string; roles: string[]; tenantId?: string; }
export function signJwtToken(payload: AuthPrincipal, privateKey: string, expiresIn: SignOptions['expiresIn'] = '15m'): string {
  const options: SignOptions = { algorithm: 'RS256', expiresIn, subject: payload.sub };
  return jwt.sign(payload, privateKey, options);
}
export function verifyJwtToken(token: string, publicKey: string): AuthPrincipal & JwtPayload { return jwt.verify(token, publicKey, { algorithms: ['RS256'] }) as AuthPrincipal & JwtPayload; }
export function bearerToken(authorizationHeader?: string): string | undefined { return authorizationHeader?.startsWith('Bearer ') ? authorizationHeader.slice('Bearer '.length) : undefined; }

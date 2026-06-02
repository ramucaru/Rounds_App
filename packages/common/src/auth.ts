import jwt, { JwtPayload } from 'jsonwebtoken';
export interface AuthPrincipal { sub: string; phoneNumber?: string; roles: string[]; tenantId?: string; }
export function signJwtToken(payload: AuthPrincipal, privateKey: string, expiresIn = '15m'): string { return jwt.sign(payload, privateKey, { algorithm: 'RS256', expiresIn, subject: payload.sub }); }
export function verifyJwtToken(token: string, publicKey: string): AuthPrincipal & JwtPayload { return jwt.verify(token, publicKey, { algorithms: ['RS256'] }) as AuthPrincipal & JwtPayload; }
export function bearerToken(authorizationHeader?: string): string | undefined { return authorizationHeader?.startsWith('Bearer ') ? authorizationHeader.slice('Bearer '.length) : undefined; }

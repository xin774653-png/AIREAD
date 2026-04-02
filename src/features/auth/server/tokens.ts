import 'server-only'

import { createHmac, timingSafeEqual } from 'node:crypto'
import { ACCESS_TOKEN_TTL_SECONDS, REFRESH_TOKEN_TTL_SECONDS } from '@/features/auth/constants'
import type { User, UserRole, UserStatus } from '@/features/users/types/user'

export type TokenType = 'access' | 'refresh'

interface BaseTokenPayload {
  sub: number
  name: string
  email: string
  role: UserRole
  status: UserStatus
  type: TokenType
  exp: number
}

export interface AccessTokenPayload extends BaseTokenPayload {
  type: 'access'
}

export interface RefreshTokenPayload extends BaseTokenPayload {
  type: 'refresh'
  sid: string
}

type TokenPayload = AccessTokenPayload | RefreshTokenPayload

type VerifyFailureReason = 'missing' | 'invalid' | 'expired'

interface VerifySuccess<TPayload extends TokenPayload> {
  ok: true
  payload: TPayload
}

interface VerifyFailure {
  ok: false
  reason: VerifyFailureReason
}

export type VerifyResult<TPayload extends TokenPayload> = VerifySuccess<TPayload> | VerifyFailure

interface IssuedAuthTokens {
  accessToken: string
  refreshToken: string
  accessExpiresAt: number
}

const tokenSecret = process.env.AUTH_TOKEN_SECRET ?? 'demo_auth_secret_change_in_production'

function toBase64Url(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64url')
}

function fromBase64Url(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8')
}

function getSignature(value: string): string {
  return createHmac('sha256', tokenSecret).update(value).digest('base64url')
}

function encodeToken(payload: TokenPayload): string {
  const encodedPayload = toBase64Url(JSON.stringify(payload))
  const signature = getSignature(encodedPayload)
  return `${encodedPayload}.${signature}`
}

function parseToken<TPayload extends TokenPayload>(
  rawToken: string | undefined,
  expectedType: TokenType
): VerifyResult<TPayload> {
  if (!rawToken) {
    return { ok: false, reason: 'missing' }
  }

  const [encodedPayload, signature] = rawToken.split('.')
  if (!encodedPayload || !signature) {
    return { ok: false, reason: 'invalid' }
  }

  const expectedSignature = getSignature(encodedPayload)
  const signatureBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expectedSignature)

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return { ok: false, reason: 'invalid' }
  }

  let payload: TokenPayload
  try {
    payload = JSON.parse(fromBase64Url(encodedPayload)) as TokenPayload
  } catch {
    return { ok: false, reason: 'invalid' }
  }

  if (
    typeof payload.exp !== 'number' ||
    typeof payload.sub !== 'number' ||
    payload.type !== expectedType
  ) {
    return { ok: false, reason: 'invalid' }
  }

  if (payload.type === 'refresh' && typeof payload.sid !== 'string') {
    return { ok: false, reason: 'invalid' }
  }

  const nowSeconds = Math.floor(Date.now() / 1000)
  if (payload.exp <= nowSeconds) {
    return { ok: false, reason: 'expired' }
  }

  return { ok: true, payload: payload as TPayload }
}

function buildAccessPayload(user: User): AccessTokenPayload {
  return {
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    type: 'access',
    exp: Math.floor(Date.now() / 1000) + ACCESS_TOKEN_TTL_SECONDS,
  }
}

function buildRefreshPayload(user: User, sessionId: string): RefreshTokenPayload {
  return {
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    type: 'refresh',
    sid: sessionId,
    exp: Math.floor(Date.now() / 1000) + REFRESH_TOKEN_TTL_SECONDS,
  }
}

export function issueAuthTokens(user: User, refreshSessionId: string): IssuedAuthTokens {
  const accessPayload = buildAccessPayload(user)
  const refreshPayload = buildRefreshPayload(user, refreshSessionId)

  return {
    accessToken: encodeToken(accessPayload),
    refreshToken: encodeToken(refreshPayload),
    accessExpiresAt: accessPayload.exp,
  }
}

export function verifyAccessToken(rawToken: string | undefined): VerifyResult<AccessTokenPayload> {
  return parseToken<AccessTokenPayload>(rawToken, 'access')
}

export function verifyRefreshToken(rawToken: string | undefined): VerifyResult<RefreshTokenPayload> {
  return parseToken<RefreshTokenPayload>(rawToken, 'refresh')
}

export function getUserFromPayload(payload: AccessTokenPayload | RefreshTokenPayload): User {
  return {
    id: payload.sub,
    name: payload.name,
    email: payload.email,
    role: payload.role,
    status: payload.status,
  }
}

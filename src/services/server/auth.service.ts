import { compare } from 'bcryptjs'
import type { AccessTokenPayload, RefreshTokenPayload } from '@/features/auth/server/tokens'
import { issueAuthTokens } from '@/features/auth/server/tokens'
import {
  createRefreshSession,
  getRefreshSessionById,
  revokeExpiredSessions,
  revokeRefreshSession,
  rotateRefreshSession,
} from '@/services/server/session.service'
import { getUserById, getUserByUsernameWithPassword } from '@/services/server/user.service'
import type { User } from '@/features/users/types/user'

export interface AuthIssueResult {
  user: User
  accessToken: string
  refreshToken: string
  accessExpiresAt: number
}

export async function authenticateByPassword(
  username: string,
  password: string
): Promise<AuthIssueResult | null> {
  await revokeExpiredSessions()

  const userRecord = await getUserByUsernameWithPassword(username)
  if (!userRecord) {
    return null
  }

  const isPasswordMatched = await compare(password, userRecord.passwordHash)
  if (!isPasswordMatched) {
    return null
  }

  const user: User = {
    id: userRecord.id,
    name: userRecord.name,
    email: userRecord.email,
    role: userRecord.role,
    status: userRecord.status,
  }

  return issueTokensForUser(user)
}

export async function issueTokensForUser(user: User): Promise<AuthIssueResult> {
  const refreshSession = await createRefreshSession(user.id)
  const issuedTokens = issueAuthTokens(user, refreshSession.id)

  return {
    user,
    accessToken: issuedTokens.accessToken,
    refreshToken: issuedTokens.refreshToken,
    accessExpiresAt: issuedTokens.accessExpiresAt,
  }
}

export async function getSessionUserByAccessPayload(payload: AccessTokenPayload): Promise<User | null> {
  return getUserById(payload.sub)
}

export async function refreshByPayload(payload: RefreshTokenPayload): Promise<AuthIssueResult | null> {
  await revokeExpiredSessions()

  const refreshSession = await getRefreshSessionById(payload.sid)
  if (!refreshSession || refreshSession.expiresAt.getTime() <= Date.now()) {
    return null
  }

  const user = await getUserById(payload.sub)
  if (!user) {
    return null
  }

  const rotatedSession = await rotateRefreshSession(refreshSession.id, user.id)
  const issuedTokens = issueAuthTokens(user, rotatedSession.id)

  return {
    user,
    accessToken: issuedTokens.accessToken,
    refreshToken: issuedTokens.refreshToken,
    accessExpiresAt: issuedTokens.accessExpiresAt,
  }
}

export async function logoutByPayload(payload: RefreshTokenPayload): Promise<void> {
  await revokeRefreshSession(payload.sid)
}

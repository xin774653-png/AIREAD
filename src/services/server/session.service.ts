import { randomUUID } from 'node:crypto'
import { prisma } from '@/lib/prisma'
import { REFRESH_TOKEN_TTL_SECONDS } from '@/features/auth/constants'

const REFRESH_SESSION_TYPE = 'refresh'

export interface RefreshSession {
  id: string
  userId: number
  expiresAt: Date
}

function getRefreshExpiryDate(): Date {
  return new Date(Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000)
}

export async function createRefreshSession(userId: number): Promise<RefreshSession> {
  const session = await prisma.authSession.create({
    data: {
      id: randomUUID(),
      userId,
      type: REFRESH_SESSION_TYPE,
      expiresAt: getRefreshExpiryDate(),
    },
    select: {
      id: true,
      userId: true,
      expiresAt: true,
    },
  })

  return session
}

export async function getRefreshSessionById(sessionId: string): Promise<RefreshSession | null> {
  const session = await prisma.authSession.findFirst({
    where: {
      id: sessionId,
      type: REFRESH_SESSION_TYPE,
    },
    select: {
      id: true,
      userId: true,
      expiresAt: true,
    },
  })

  return session
}

export async function rotateRefreshSession(previousSessionId: string, userId: number): Promise<RefreshSession> {
  await prisma.authSession.deleteMany({
    where: {
      id: previousSessionId,
      type: REFRESH_SESSION_TYPE,
      userId,
    },
  })

  return createRefreshSession(userId)
}

export async function revokeRefreshSession(sessionId: string): Promise<void> {
  await prisma.authSession.deleteMany({
    where: {
      id: sessionId,
      type: REFRESH_SESSION_TYPE,
    },
  })
}

export async function revokeExpiredSessions(): Promise<void> {
  await prisma.authSession.deleteMany({
    where: {
      expiresAt: {
        lt: new Date(),
      },
    },
  })
}

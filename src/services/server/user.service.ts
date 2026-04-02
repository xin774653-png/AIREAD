import { prisma } from '@/lib/prisma'
import type { User } from '@/features/users/types/user'

export interface UserWithPassword extends User {
  username: string
  passwordHash: string
}

function toUser(record: {
  id: number
  name: string
  email: string
  role: 'admin' | 'user'
  status: 'active' | 'inactive'
}): User {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    status: record.status,
  }
}

export async function getUserList(): Promise<User[]> {
  const records = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    },
    orderBy: { id: 'desc' },
  })

  return records.map(toUser)
}

export async function getUserById(userId: number): Promise<User | null> {
  const record = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    },
  })

  return record ? toUser(record) : null
}

export async function getUserByUsernameWithPassword(
  username: string
): Promise<UserWithPassword | null> {
  const record = await prisma.user.findUnique({
    where: { username },
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      passwordHash: true,
      role: true,
      status: true,
    },
  })

  if (!record) {
    return null
  }

  return {
    id: record.id,
    username: record.username,
    name: record.name,
    email: record.email,
    passwordHash: record.passwordHash,
    role: record.role,
    status: record.status,
  }
}

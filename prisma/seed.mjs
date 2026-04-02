import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function upsertUser({ username, name, email, password, role, status }) {
  const passwordHash = await hash(password, 10)

  return prisma.user.upsert({
    where: { username },
    update: {
      name,
      email,
      passwordHash,
      role,
      status,
    },
    create: {
      username,
      name,
      email,
      passwordHash,
      role,
      status,
    },
  })
}

async function main() {
  await upsertUser({
    username: 'admin',
    name: '系统管理员',
    email: 'admin@example.com',
    password: '123456',
    role: 'admin',
    status: 'active',
  })

  await upsertUser({
    username: 'user01',
    name: '张三',
    email: 'zhangsan@example.com',
    password: '123456',
    role: 'user',
    status: 'inactive',
  })

  await upsertUser({
    username: 'user02',
    name: '李四',
    email: 'lisi@example.com',
    password: '123456',
    role: 'user',
    status: 'active',
  })

  console.log('Seed completed.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

'use server'

import { getUserList } from '@/services/server/user.service'

export async function getUserListAction() {
  return getUserList()
}

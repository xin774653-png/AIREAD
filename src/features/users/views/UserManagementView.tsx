'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AlertTriangle, RefreshCcw, Search, ShieldCheck, UserCheck, Users } from 'lucide-react'
import { useUserList } from '@/features/users/hooks/useUserList'

type RoleFilter = 'all' | 'admin' | 'user'
type StatusFilter = 'all' | 'active' | 'inactive'

function UserManagementView() {
  const { users, loading, error, refresh } = useUserList()
  const [keyword, setKeyword] = useState('')
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const filteredUsers = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase()

    return users.filter((user) => {
      const matchesKeyword =
        normalizedKeyword.length === 0 ||
        user.name.toLowerCase().includes(normalizedKeyword) ||
        user.email.toLowerCase().includes(normalizedKeyword)
      const matchesRole = roleFilter === 'all' || user.role === roleFilter
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter

      return matchesKeyword && matchesRole && matchesStatus
    })
  }, [users, keyword, roleFilter, statusFilter])

  const stats = useMemo(() => {
    const total = users.length
    const active = users.filter((user) => user.status === 'active').length
    const admins = users.filter((user) => user.role === 'admin').length
    const inactive = users.filter((user) => user.status === 'inactive').length

    return { total, active, admins, inactive }
  }, [users])

  const clearFilters = () => {
    setKeyword('')
    setRoleFilter('all')
    setStatusFilter('all')
  }

  const getInitials = (name: string) => {
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('')
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-24 animate-pulse rounded-2xl bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-muted/70" />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 animate-pulse rounded-xl bg-muted/70" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <Card className="mx-auto max-w-lg border-destructive/30 bg-destructive/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="size-5" />
            数据加载失败
          </CardTitle>
          <CardDescription>{error}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={refresh}>重新获取</Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/20 blur-2xl" />
        <div className="absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-emerald-400/20 blur-2xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-xs tracking-wide text-white/80">
              User Intelligence
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">用户管理中心</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              集中查看用户状态、角色分布和检索结果，支持快速过滤与数据刷新。
            </p>
          </div>
          <Button
            onClick={refresh}
            variant="outline"
            className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <RefreshCcw className="mr-2 size-4" />
            刷新数据
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-sky-200/50 bg-sky-50/50">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">用户总数</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.total}</p>
            </div>
            <Users className="size-6 text-sky-600" />
          </CardContent>
        </Card>
        <Card className="border-emerald-200/50 bg-emerald-50/50">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">活跃用户</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.active}</p>
            </div>
            <UserCheck className="size-6 text-emerald-600" />
          </CardContent>
        </Card>
        <Card className="border-indigo-200/50 bg-indigo-50/50">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">管理员</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.admins}</p>
            </div>
            <ShieldCheck className="size-6 text-indigo-600" />
          </CardContent>
        </Card>
        <Card className="border-amber-200/50 bg-amber-50/50">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">非活跃</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.inactive}</p>
            </div>
            <AlertTriangle className="size-6 text-amber-600" />
          </CardContent>
        </Card>
      </section>

      <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_190px_190px_auto] xl:items-end">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="搜索用户名或邮箱"
              className="h-10 pl-9"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="role-filter" className="text-xs text-muted-foreground">
              角色筛选
            </label>
            <Select
              value={roleFilter}
              onValueChange={(value) => setRoleFilter(value as RoleFilter)}
            >
              <SelectTrigger id="role-filter" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部角色</SelectItem>
                <SelectItem value="admin">管理员</SelectItem>
                <SelectItem value="user">普通用户</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label htmlFor="status-filter" className="text-xs text-muted-foreground">
              状态筛选
            </label>
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as StatusFilter)}
            >
              <SelectTrigger id="status-filter" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="active">活跃</SelectItem>
                <SelectItem value="inactive">非活跃</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm" className="h-10" onClick={clearFilters}>
            重置筛选
          </Button>
        </div>
      </section>

      {filteredUsers.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
            <p className="text-sm text-muted-foreground">没有匹配到用户，请尝试调整筛选条件。</p>
            <Button variant="outline" onClick={clearFilters}>
              清空筛选
            </Button>
          </CardContent>
        </Card>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredUsers.map((user) => (
            <Card
              key={user.id}
              className="group border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-10 items-center justify-center rounded-full text-sm font-semibold ${
                        user.role === 'admin'
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <CardTitle className="text-base">{user.name}</CardTitle>
                      <CardDescription>#{user.id}</CardDescription>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      user.status === 'active'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {user.status === 'active' ? '活跃' : '非活跃'}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">邮箱</p>
                  <p className="mt-1 break-all text-sm text-slate-700">{user.email}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.role === 'admin'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {user.role === 'admin' ? '管理员' : '普通用户'}
                  </span>
                  <Button variant="ghost" size="sm">
                    查看详情
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      )}
    </div>
  )
}

export default UserManagementView

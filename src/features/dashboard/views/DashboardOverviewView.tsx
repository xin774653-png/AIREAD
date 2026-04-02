'use client'

import { useMemo } from 'react'
import { Activity, ArrowRight, Boxes, ShieldCheck, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { getAppMeta } from '@/services/server/app-meta.service'

function DashboardOverviewView() {
  const appMeta = useMemo(() => getAppMeta(), [])

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          Admin Framework
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">管理后台概览</h1>
        <p className="mt-2 text-sm text-slate-600">
          当前项目：{appMeta.projectName}，技术栈：{appMeta.techStack.join(' + ')}。
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-sky-200/70 bg-sky-50/60">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">在线会话</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">128</p>
            </div>
            <Activity className="size-5 text-sky-600" />
          </CardContent>
        </Card>

        <Card className="border-emerald-200/70 bg-emerald-50/60">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">活跃用户</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">64</p>
            </div>
            <Users className="size-5 text-emerald-600" />
          </CardContent>
        </Card>

        <Card className="border-indigo-200/70 bg-indigo-50/60">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">权限策略</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">12</p>
            </div>
            <ShieldCheck className="size-5 text-indigo-600" />
          </CardContent>
        </Card>

        <Card className="border-amber-200/70 bg-amber-50/60">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-slate-500">业务模块</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">8</p>
            </div>
            <Boxes className="size-5 text-amber-600" />
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle>快速开始</CardTitle>
          <CardDescription>这是后台基础骨架，你可以从用户管理、权限中心、系统设置继续扩展。</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-600">
          <p>1. 接入真实接口并替换示例数据源。</p>
          <p>2. 追加菜单模块和权限守卫。</p>
          <p>3. 按业务域拆分 `features/*` 目录。</p>
        </CardContent>
        <CardFooter className="justify-between">
          <Button variant="outline" size="sm">
            查看文档
          </Button>

          <Dialog>
            <DialogTrigger render={<Button size="sm">打开初始化提示</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>下一步建议</DialogTitle>
                <DialogDescription>
                  推荐先完成权限模型和菜单配置，再逐个接入业务模块。
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" size="sm">
                  稍后处理
                </Button>
                <Button size="sm">
                  继续配置
                  <ArrowRight className="size-4" />
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>
    </section>
  )
}

export default DashboardOverviewView

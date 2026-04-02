import type { ReactNode } from 'react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import AppLayout from '@/components/layout/AppLayout'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  )
}

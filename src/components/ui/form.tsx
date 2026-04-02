import * as React from 'react'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

function Form({ className, ...props }: React.ComponentProps<'form'>) {
  return <form className={cn('space-y-4', className)} {...props} />
}

function FormItem({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('grid gap-1.5', className)} {...props} />
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return <Label className={cn('text-sm font-medium', className)} {...props} />
}

function FormControl({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('grid gap-1', className)} {...props} />
}

function FormDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn('text-xs text-muted-foreground', className)} {...props} />
}

function FormMessage({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn('text-xs text-destructive', className)} {...props} />
}

export { Form, FormControl, FormDescription, FormItem, FormLabel, FormMessage }

import { useEffect } from 'react'

export function usePageTitle(pageTitle: string): void {
  useEffect(() => {
    const previousTitle = document.title
    document.title = pageTitle

    return () => {
      document.title = previousTitle
    }
  }, [pageTitle])
}

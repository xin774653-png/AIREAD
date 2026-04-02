export interface AppMeta {
  projectName: string
  techStack: string[]
}

export function getAppMeta(): AppMeta {
  return {
    projectName: 'reactdemo',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
  }
}

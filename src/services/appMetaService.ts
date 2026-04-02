export interface AppMeta {
  projectName: string
  techStack: string[]
}

export function getAppMeta(): AppMeta {
  return {
    projectName: 'reactdemo',
    techStack: ['Vite', 'React', 'TypeScript', 'React Router'],
  }
}

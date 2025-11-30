import type { components, paths } from './schema'

declare global {
  type ApiPaths = paths
  type Schemas = components['schemas']
}

export {}

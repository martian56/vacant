import next from 'eslint-config-next'
import prettier from 'eslint-config-prettier/flat'

const config = [
  { ignores: ['.next/**', 'node_modules/**', '_private/**', 'next-env.d.ts'] },
  ...next,
  prettier,
]

export default config

import { defineConfig } from 'checkly'

const config = defineConfig({
  projectName: 'sabivip',
  logicalId: 'sabivip',
  checks: {
    checkMatch: '__checks__/**/*.check.ts',
  },
})

export default config

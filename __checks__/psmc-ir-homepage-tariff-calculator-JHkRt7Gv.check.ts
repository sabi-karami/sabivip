/**
* This is a Checkly CLI BrowserCheck construct. To learn more, visit:
* - https://www.checklyhq.com/docs/cli/
* - https://www.checklyhq.com/docs/cli/constructs-reference/#browsercheck
*/

import { BrowserCheck, Frequency, RetryStrategyBuilder, AlertChannel } from 'checkly/constructs'

new BrowserCheck('psmc-ir-homepage-tariff-calculator-JHkRt7Gv', {
  name: 'psmc.ir - Homepage & tariff calculator',
  activated: true,
  muted: false,
  shouldFail: false,
  runParallel: false,
  locations: ['eu-central-1', 'eu-south-1'],
  tags: [],
  frequency: Frequency.EVERY_10M,
  environmentVariables: [],
  alertChannels: [AlertChannel.fromId(572324)],
  code: {
    entrypoint: './psmc-ir-homepage-tariff-calculator-JHkRt7Gv.spec.ts',
  },
  retryStrategy: RetryStrategyBuilder.fixedStrategy({
    baseBackoffSeconds: 0,
    maxRetries: 1,
    maxDurationSeconds: 600,
    sameRegion: false,
  }),
})

const { mqttConfig } = require('./config')

const base = mqttConfig.prefix

const TOPICS = {
  cmd: {
    power: `${base}/cmd/power`,
    mode: `${base}/cmd/mode`,
    sleep: `${base}/cmd/sleep`,
    ramp: `${base}/cmd/ramp`,
    manual: `${base}/cmd/manual`,
    hole: `${base}/cmd/hole`,
  },
  state: `${base}/state`,
  availability: `${base}/availability`,
  activityLogs: `${base}/activity_logs`,
}

module.exports = { TOPICS }

const { getMqttClient } = require('./client')
const { TOPICS } = require('./topics')

const publish = (topic, payload, retain = false) => {
  getMqttClient().publish(topic, String(payload), { qos: 1, retain })
}

const sendPower = (value) => publish(TOPICS.cmd.power, value, false)
const sendMode = (value) => publish(TOPICS.cmd.mode, value, true)
const sendSleep = (value) => publish(TOPICS.cmd.sleep, value ? 1 : 0, true)
const sendRamp = (ms) => publish(TOPICS.cmd.ramp, Number(ms), true)
const sendManual = (mask) => publish(TOPICS.cmd.manual, Array.isArray(mask) ? mask.join(',') : mask, false)
const sendHole = (hole) => publish(TOPICS.cmd.hole, hole, false)

module.exports = {
  sendPower,
  sendMode,
  sendSleep,
  sendRamp,
  sendManual,
  sendHole,
}

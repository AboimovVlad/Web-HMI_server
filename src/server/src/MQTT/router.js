const { getMqttClient } = require('./client')
const { TOPICS } = require('./topics')

const parsePayload = (raw) => {
  const text = raw.toString('utf8').trim()
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

const registerMqttRouter = ({ onState, onAvailability, onActivityLog }) => {
  const client = getMqttClient()

  client.subscribe([TOPICS.state, TOPICS.availability, TOPICS.activityLogs], { qos: 1 }, (err) => {
    if (err) console.error('[MQTT] subscribe error:', err.message)
  })

  client.on('message', (topic, message) => {
    const payload = parsePayload(message)

    if (topic === TOPICS.state) return onState?.(payload)
    if (topic === TOPICS.availability) return onAvailability?.(String(payload))
    if (topic === TOPICS.activityLogs) return onActivityLog?.(payload)
  })
}

module.exports = { registerMqttRouter }

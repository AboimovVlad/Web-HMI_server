const mqtt = require('mqtt')
const { mqttConfig } = require('./config')

let client = null

const initMqttClient = () => {
  if (client) return client

  client = mqtt.connect(mqttConfig.url, mqttConfig.options)

  client.on('connect', () => console.log('[MQTT] connected'))
  client.on('reconnect', () => console.log('[MQTT] reconnecting'))
  client.on('error', (err) => console.error('[MQTT] error:', err.message))

  return client
}

const getMqttClient = () => {
  if (!client) throw new Error('MQTT client is not initialized')
  return client
}

module.exports = { initMqttClient, getMqttClient }

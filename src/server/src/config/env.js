const path = require('node:path')
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') })

function required(name) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || 4000),
  clientUrl: required('CLIENT_URL'),
  databaseUrl: required('DATABASE_URL'),
  mqttUrl: process.env.MQTT_BROKER_URL,
  mqttUsername: process.env.MQTT_USERNAME,
  mqttPassword: process.env.MQTT_PASSWORD,
  mqttClientId: process.env.MQTT_CLIENT_ID,
  mqttTopicPrefix: process.env.MQTT_TOPIC_PREFIX,
  secretAcces: process.env.SESIONACCES,
  sesionRefresh: process.env.SESIONREFRESH,
}

module.exports = { env }
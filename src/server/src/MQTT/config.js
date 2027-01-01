const mqttConfig = {
    url: `mqtts://${process.env.MQTT_HOST}:${process.env.MQTT_PORT}`,
    prefix: process.env.MQTT_TOPIC_PREFIX,
    options: {
      clientId: process.env.MQTT_CLIENT,
      username: process.env.MQTT_CLIENT,
      password: process.env.MQTT_PASSWORD,
      reconnectPeriod: 2000,
    },
  }
  
  module.exports = { mqttConfig }
  
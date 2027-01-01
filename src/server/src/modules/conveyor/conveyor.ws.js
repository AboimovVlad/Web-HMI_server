const socketRouter = (io) => {
    const nsp = io.of('/conveyor')

    nsp.on('connection', (socket) => {
        socket.on('client:ping', (_payload, ack) => {
            if (typeof ack === 'function') ack({ ok: true })
        })
    })

    return {
        nsp,
        actualState(payload) {
            nsp.emit('actualState', payload)
        },
        activityLogs(payload) {
            nsp.emit('activityLogs', payload)
        },
        pushAvailability(payload) {
            nsp.emit('availability', payload)
        },
    }
}

module.exports = socketRouter
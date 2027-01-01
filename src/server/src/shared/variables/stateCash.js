const cashState = {state: null}

const setState = (state) => cashState.state = state

const getState = () => { return cashState.state }

module.exports = {
    setState,
    getState
}
// middlewares/validateConveyorCommand.js
const isBitOrBool = (v) =>
    typeof v === 'boolean' || v === 0 || v === 1
  
  const validators = {
    power: (v) => {
      if (typeof v !== 'boolean') return 'power must be boolean (true | false)'
      return null
    },
  
    mode: (v) => {
      if (v !== 'AUTO' && v !== 'MANUAL') return 'mode must be AUTO or MANUAL'
      return null
    },
  
    sleep: (v) => {
      if (typeof v !== 'boolean') return 'sleep must be boolean (true | false)'
      return null
    },
  
    ramp: (v) => {
      if (typeof v !== 'number' || !Number.isFinite(v) || v <= 0) {
        return 'ramp must be a positive number'
      }
      return null
    },
  
    hole: (v) => {
      if (v !== 1 && v !== 2) return 'hole must be 1 or 2'
      return null
    },
  
    conveyors: (v) => {
      if (!Array.isArray(v) || v.length !== 4 || !v.every(isBitOrBool)) {
        return 'conveyors must be an array of length 4 (0/1 or boolean)'
      }
      return null
    },
  
    status: (v) => {
      if (v !== 'event' && v !== 'fault') return 'status must be event or fault'
      return null
    },
  }
  
  const validateConveyorCommand = (req, res, next) => {
    const body = req.body
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Request body must be a JSON object' })
      return
    }
  
    const keys = Object.keys(body).filter((k) => k in validators)
    if (keys.length === 0) {
      res.status(400).json({ error: 'Empty or unknown command payload' })
      return
    }
  
    const errors = []
    const validatedData = {}
  
    for (const key of keys) {
      const error = validators[key](body[key])
      if (error) {
        errors.push({ field: key, message: error })
      } else {
        validatedData[key] = body[key]
      }
    }
  
    if (errors.length > 0) {
      res.status(400).json({ error: 'Validation failed', details: errors })
      return
    }
  
    req.validatedData = validatedData
    next()
  }
  
  module.exports = { validateConveyorCommand }
  
const validator = require('validator')

const validateEmail = (req, res, next) => {
    const {email, password, device} = req.body || {}

    if (typeof email !== 'string') {
      return res.status(400).json({message: 'invalid email or password'})
    }
  
    const trimmed = email.trim();
    
    if (!validator.isEmail(trimmed)) {
      return res.status(400).json({message: 'invalid email or password'})
    }
  
    const normalized = validator.normalizeEmail(trimmed, {
        gmail_remove_dots: false,
        gmail_remove_subaddress: false
    });
  
    req.validatedData = {
        email: normalized,
        password: password,
        device: (typeof device === 'string' && device.trim()) || req.headers['user-agent'] || 'unknown'
    }
    next()
  }
  
  
  module.exports = validateEmail
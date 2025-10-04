const store = global.__OTP_STORE || {}

module.exports = async (req, res) => {
  const { email, otp } = req.body
  const entry = store[email]
  if(!entry) return res.json({verified:false})
  if(entry.expiresAt < Date.now()) return res.json({verified:false, expired:true})
  if(entry.otp === otp){
    delete store[email]
    return res.json({verified:true})
  }
  return res.json({verified:false})
}

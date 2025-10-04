const store = global.__OTP_STORE = global.__OTP_STORE || {}

module.exports = async (req, res) => {
  if(req.method === 'POST'){
    const { email } = req.body
    if(!email) return res.status(400).json({error:'email required'})
    const otp = ('' + Math.floor(100000 + Math.random() * 900000))
    store[email] = { otp, expiresAt: Date.now() + 5*60*1000 }

    try{
      const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY
      if(!SENDGRID_API_KEY) throw new Error('No SendGrid key configured')
      const sgMail = require('@sendgrid/mail')
      sgMail.setApiKey(SENDGRID_API_KEY)
      await sgMail.send({
        to: email,
        from: 'no-reply@talrn-example.com',
        subject: 'Your Talrn OTP',
        text: `Your OTP is ${otp}. It expires in 5 minutes.`,
        html: `<p>Your OTP is <strong>${otp}</strong>. It expires in 5 minutes.</p>`
      })
      return res.json({ok:true})
    }catch(err){
      console.error('Send error', err.message)
      return res.status(500).json({error: err.message || 'send failed'})
    }
  }
  res.status(405).json({error:'method not allowed'})
}

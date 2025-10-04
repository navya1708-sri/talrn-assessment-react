import React from 'react'
import Header from '../components/Header'
import OtpModal from '../components/OtpModal'
import axios from 'axios'

export default function Join(){
  const [form, setForm] = React.useState({name:'', email:'', phone:''})
  const [errors, setErrors] = React.useState({})
  const [otpOpen, setOtpOpen] = React.useState(false)
  const [emailSentTo, setEmailSentTo] = React.useState('')

  function validate(){
    const e = {}
    if(!form.name.trim()) e.name = 'Name required'
    if(!form.email.match(/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/)) e.email = 'Valid email required'
    if(!form.phone.match(/^\\+?[0-9]{7,15}$/)) e.phone = 'Valid phone required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e){
    e.preventDefault()
    if(!validate()) return
    try{
      const res = await axios.post('/api/send-otp', {email: form.email})
      if(res.data?.ok){
        setEmailSentTo(form.email)
        setOtpOpen(true)
      } else {
        alert('Failed to send OTP')
      }
    }catch(err){
      console.error(err)
      alert('Network error sending OTP')
    }
  }

  async function handleVerify(otp){
    try{
      const res = await axios.post('/api/verify-otp', {email: emailSentTo, otp})
      if(res.data?.verified){
        window.location.href = '/join/success'
      } else {
        alert('Wrong OTP')
      }
    }catch(err){
      console.error(err)
      alert('Verification failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Join Talrn</h1>
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
          <div>
            <label className="block text-sm">Full name</label>
            <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="w-full p-2 border rounded" />
            {errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input value={form.email} onChange={e=>setForm({...form, email: e.target.value})} className="w-full p-2 border rounded" />
            {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
          </div>
          <div>
            <label className="block text-sm">Phone</label>
            <input value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} className="w-full p-2 border rounded" />
            {errors.phone && <div className="text-red-600 text-sm">{errors.phone}</div>}
          </div>
          <div className="flex justify-end">
            <button type="submit" className="px-4 py-2 bg-black text-white rounded">Register</button>
          </div>
        </form>

        <OtpModal open={otpOpen} onClose={() => setOtpOpen(false)} onVerify={handleVerify} email={emailSentTo} />
      </main>
    </div>
  )
}

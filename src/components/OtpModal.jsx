import React from 'react'

export default function OtpModal({open, onClose, onVerify, email}){
  const [otp, setOtp] = React.useState('')
  if(!open) return null
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded w-96">
        <h3 className="text-lg font-semibold mb-2">Enter OTP</h3>
        <p className="text-sm mb-4">We've sent a 6-digit OTP to {email}</p>
        <input value={otp} onChange={e=>setOtp(e.target.value)} placeholder="123456" className="w-full p-2 border rounded mb-4" />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2">Cancel</button>
          <button onClick={() => onVerify(otp)} className="px-4 py-2 bg-black text-white rounded">Verify</button>
        </div>
      </div>
    </div>
  )
}

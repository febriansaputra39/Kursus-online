import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ThankYouPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/'), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="thankyou">
      <h2>Terima kasih telah mendaftar! 🎉</h2>
      <p>Kamu akan diarahkan kembali ke beranda...</p>
    </div>
  )
}

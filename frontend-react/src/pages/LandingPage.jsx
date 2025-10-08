import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()
  
  return (
    <div className="container">
      <h1>Selamat Datang di Pendaftaran Kursus Online</h1>
      <p>Kembangkan keahlianmu bersama kami 🚀</p>
      <button className="btn" onClick={() => navigate('/register')}>
        Daftar Kursus
      </button>
    </div>
  )
}

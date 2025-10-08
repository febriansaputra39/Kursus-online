import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', course: '' })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/api/register', formData)
      
      // Redirect ke WhatsApp setelah daftar
      const msg = `Halo Kak, saya sudah daftar di ${formData.course}, dengan data:%0A%0ANama: ${formData.name}%0AEmail: ${formData.email}%0A%0ATerima kasih,%0A${formData.name}`
      window.open(`https://wa.me/62?text=${msg}`, '_blank')

      // Arahkan ke halaman Thank You
      navigate('/thankyou')
    } catch (err) {
      alert('Gagal mengirim data!')
    }
  }

  return (
    <div className="form-container">
      <h2>Pendaftaran Kursus</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Nama Lengkap" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="text" name="course" placeholder="Kursus yang ingin diikuti" onChange={handleChange} required />
        <button className="btn" type="submit">Daftar Sekarang</button>
      </form>
    </div>
  )
}

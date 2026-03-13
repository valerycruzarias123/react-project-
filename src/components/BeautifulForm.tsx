import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function BeautifulForm() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="glass-panel" style={{ padding: '2.5rem', width: '100%', maxWidth: '400px' }}>
      <h2 style={{ marginBottom: '0.5rem', fontSize: '1.8rem', fontWeight: 600 }}>Crea tu Cuenta</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Únete para interactuar con las físicas.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input 
            type="text" 
            name="name"
            id="name"
            className="input-field" 
            placeholder=" "
            value={formData.name}
            onChange={handleChange}
            required
          />
          <label htmlFor="name" className="input-label">Nombre Completo</label>
        </div>

        <div className="input-group">
          <input 
            type="email" 
            name="email"
            id="email"
            className="input-field" 
            placeholder=" "
            value={formData.email}
            onChange={handleChange}
            required
          />
          <label htmlFor="email" className="input-label">Correo Electrónico</label>
        </div>

        <div className="input-group">
          <input 
            type="password" 
            name="password"
            id="password"
            className="input-field" 
            placeholder=" "
            value={formData.password}
            onChange={handleChange}
            required
          />
          <label htmlFor="password" className="input-label">Contraseña</label>
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
          <span>Comenzar</span>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}

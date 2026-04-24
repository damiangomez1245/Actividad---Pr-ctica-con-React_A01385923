import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Typography, Paper } from '@mui/material';
import { CustomButton } from '../components/CustomButton';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Aquí conectamos con tu Backend. 
    // Sustituye 'http://localhost:3000/api/login' con la URL real de tu backend.
    try {
      /* CÓDIGO REAL PARA EL BACKEND:
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (response.ok) {
        localStorage.setItem('isAuthenticated', 'true');
        navigate('/home');
      } else {
        alert('Credenciales inválidas');
      }
      */

      // SIMULACIÓN para que puedas probarlo ahora mismo:
      if (username === 'admin' && password === '1234') {
        localStorage.setItem('isAuthenticated', 'true');
        navigate('/home');
      } else {
        alert('Usuario: admin, Contraseña: 1234');
      }
    } catch (error) {
      console.error("Error al conectar con el backend", error);
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: '#e0e0e0' }}>
      <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 2, width: 300 }}>
        <Typography variant="h5" textAlign="center">Iniciar Sesión</Typography>
        <TextField 
          label="Username" 
          variant="outlined" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField 
          label="Password" 
          type="password" 
          variant="outlined" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <CustomButton text="Entrar" onClick={handleLogin} />
      </Paper>
    </Box>
  );
};
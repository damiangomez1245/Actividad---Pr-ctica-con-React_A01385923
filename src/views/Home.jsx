import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { CustomButton } from '../components/CustomButton';

export const Home = () => {
  // Variable de estado de React
  const [contador, setContador] = useState(0);

  const actualizarVariable = () => {
    setContador(contador + 1);
  };

  return (
    <Box sx={{ p: 4, minHeight: '80vh' }}>
      <Typography variant="h4" gutterBottom>Bienvenido a la vista principal</Typography>
      
      <Typography variant="body1" sx={{ my: 2 }}>
        El valor actual de la variable es: <strong>{contador}</strong>
      </Typography>

      {/* Uso del componente personalizado */}
      <CustomButton 
        text="Aumentar valor" 
        color="secondary" 
        onClick={actualizarVariable} 
      />
    </Box>
  );
};
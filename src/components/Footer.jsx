import { Box, Typography } from '@mui/material';

export const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#f5f5f5', p: 3, mt: 'auto', textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        © 2026 Desarrollo de Aplicaciones Frontend
      </Typography>
    </Box>
  );
};
import { Button } from '@mui/material';

export const CustomButton = ({ text, onClick, color = "primary" }) => {
  return (
    <Button variant="contained" color={color} onClick={onClick}>
      {text}
    </Button>
  );
};
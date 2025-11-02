import { useState } from 'react';
import { Card, CardContent, Typography, Stack, TextField, Button } from '@mui/material';

// El prop { onRegister } se usará para enviar datos al componente padre (App.jsx)
function FormRegistro({ onRegister }) {
  const [data, setData] = useState({ name: '', breed: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  // --- Esta función está corregida ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.name.trim() && data.breed.trim()) {
      // 1. Envía los datos al componente padre (App)
      onRegister(data);
      // 2. Limpia los campos del formulario
      setData({ name: '', breed: '' });
    } else {
      // 3. Muestra un error si los campos están vacíos
      alert('Por favor complete todos los campos');
    }
  };

  return (
    <Card sx={{ width: '90%', maxWidth: 400, boxShadow: 3, borderRadius: 2, p: 2 }}>
      <CardContent>
        <Typography variant="h5" textAlign="center" sx={{ mb: 2 }}>
          Registra tu animal
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Nombre"
              variant="outlined"
              name="name"
              value={data.name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              label="Raza"
              variant="outlined"
              name="breed"
              value={data.breed}
              onChange={handleChange}
              fullWidth
            />
            <Button
              type="submit"
              variant="contained"
              sx={{ 
                backgroundColor: '#1e88e5', 
                '&:hover': { backgroundColor: '#1565c0' } 
              }} 
            >
              Registrar
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}

export default FormRegistro;
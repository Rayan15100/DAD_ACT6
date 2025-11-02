import React, { useState } from 'react';
import { Stack, Typography, Avatar } from '@mui/material';

// Rutas corregidas para apuntar a la carpeta 'components'
import Ficha from './components/Ficha.jsx';
import FormRegistro from './components/FormRegistro.jsx';

// URL de una imagen de gato de internet
const catAvatarUrl = 'https://cdn-icons-png.flaticon.com/512/104/104635.png';

function App() {
  const [animal, setAnimal] = useState({ name: '', breed: '' });

  // Esta función recibe los datos desde FormRegistro
  const handleRegister = (data) => {
    setAnimal(data);
  };

  return (
    <Stack
      direction="column"
      spacing={2}
      justifyContent="center"
      alignItems="center"
      sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', p: 3 }}
    >
      <Typography variant="h3" sx={{ color: '#333', textAlign: 'center' }}>
        Formulario de Gatos
      </Typography>

      {/* Usamos la URL de la imagen del gato */}
      <Avatar alt="imagen de gato" src={catAvatarUrl} sx={{ width: 150, height: 150 }} />

      {/* Muestra los datos actuales */}
      <Ficha name={animal.name} breed={animal.breed} />

      {/* Pasa la función handleRegister al formulario */}
      <FormRegistro onRegister={handleRegister} />

    </Stack>
  );
}

export default App;
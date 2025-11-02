import { Card, CardContent, Typography, Avatar, Stack } from '@mui/material';

// URL de otra imagen de gato
const catFichaUrl = 'https://cdn-icons-png.flaticon.com/512/3688/3688609.png';

function Ficha({ name, breed }) {
  return (
    <Card sx={{ width: '90%', maxWidth: 400, boxShadow: 3, borderRadius: 2, p: 2 }}>
      <CardContent>
        <Stack spacing={2} alignItems="center">
          <Avatar alt="imagen de gato" src={catFichaUrl} sx={{ width: 120, height: 120 }} />
          <Typography variant="h5" textAlign="center">
            Ficha del Gato
          </Typography>
          {name || breed ? (
            <>
              <Typography variant="body1"><strong>Nombre:</strong> {name}</Typography>
              <Typography variant="body1"><strong>Raza:</strong> {breed}</Typography>
            </>
          ) : (
            <Typography variant="body2" color="text.secondary">
              Aún no se ha registrado ningún gato.
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default Ficha;
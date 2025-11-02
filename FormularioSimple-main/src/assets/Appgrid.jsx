//Appgrid.jsx
//Ejemplo simple con breakpoints en MUI usando Grid v2

import React from 'react';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';


export default function Appgrid() {
  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Appgrid: 3 botones que se adaptan a la pantalla.
      </Typography>

      {/*Grid container con separación*/}
      <Grid container spacing={2}>
        {/*Cada botón ocupa diferente espacio según el tamaño de la pantalla*/}
        <Grid item xs={12} sm={6} md={4}>
          <Button variant="contained" fullWidth>1</Button>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Button variant="contained" fullWidth>2</Button>
        </Grid>

        {/* El código de la imagen se corta aquí, pero este sería el tercer botón */}
        <Grid item xs={12} sm={6} md={4}>
          <Button variant="contained" fullWidth>3</Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
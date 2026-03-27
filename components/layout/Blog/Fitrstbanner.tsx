  import { Box, Button, Container, Typography } from '@mui/material'
  import React from 'react'
  import Latestnews from '../Home/Latestnews'


  export default function Fitrstbanner() {
    return (
      <Box sx={{width: "100%",
          minHeight: { xs: "80vh", md: "80vh", lg: "70vh" },
          py: { xs: 5, md: 9},  px:{xs:1,md:0}}}>
          <Container maxWidth="lg" disableGutters >
          <Latestnews/>
          </Container>
      </Box>
    )
  }

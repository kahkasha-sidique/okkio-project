"use client";

import { Colors } from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { PlayCircleOutline } from '@mui/icons-material';
import { Box, Button, Card, CardContent, CardMedia, Container, Link, Typography } from '@mui/material'

import React from 'react'

export default function Bannerfirst() {
  return (
<Box sx={{width: "100%",
        minHeight: { xs: "95vh", md: "105vh", lg: "95vh" },
          px:{xs:1,md:0},pt:{xs:5,md:2},pb:{xs:0,md:9}}}>
    <Container maxWidth="lg" disableGutters>
          <Box
            sx={{
             width:"100%",
              height: { xs: 550, md: 700 },
              
              borderRadius: "30px",
              overflow: "hidden",
              display: "flex",
             
              justifyContent: "flex-start",
             
              
               pb:4,
             pt:{xs:4,sm:"auto"},
              backgroundImage: `url('/images/home/bannerfirst/banner-image.jpg')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
           flexDirection: { xs: "column", sm: "row" },
             alignItems: { sm: "flex-end" }
            
            }}
          >
            
            <Box sx={{  px: 3, pb:6 }}>
              <Typography
                variant="h3"
                fontWeight={700}
                sx={{ mb: 2, fontSize: { xs: "29px", md: "63px" },color: Colors.WHITE ,fontFamily:Nunito.style.fontFamily}}
              >
                Reimagining the way
                <br />
            you see the world
              </Typography>
    
              <Typography
             
                sx={{
                  mb: 4,
                  maxWidth: 600,
                  mx: "auto",
                  opacity: 0.8,
                  fontSize: { xs: "14px", md: "16px" },
                  color:Colors.WHITE,
                  fontFamily:Nunito.style.fontFamily
                }}
              >
                Lorem ipsum dolor sit amet consectetur vel pharetra nulla a
                varius ac cras et est nec elementum ut facilisi tortor mi duis non.
              </Typography>
    
               <Button
        variant="outlined"
        size='large'
        sx={{ backgroundColor: Colors.WHITE, color: "black", borderRadius: "20px" ,border:"none",  alignSelf: { xs: "flex-start", sm: "auto" },fontFamily:Nunito.style.fontFamily,textTransform:"capitalize"}}
      >
        Reserve now
      </Button>
            </Box>
             <Box sx={{ px: {md:3,xs:7} }}>
        <Card
  sx={{
    display: "flex",
    borderRadius: 4,
    p: {sm:2,xs:"none"},
    alignItems: "center",
    
    maxWidth: 500,
flexDirection: { xs: "column", sm: "row" },
   
  }}
>
  
  <Box sx={{ position: 'relative', width: 170, flexShrink: 0, borderRadius: 3 }}>
    <CardMedia
      component="img"
      image="/images/home/bannerfirst/banner-card-image.png"
      sx={{
        width: '100%',
        borderRadius: 3,
        display: 'block'
      }}
    />
   
    <PlayCircleOutline
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'rgba(58, 57, 57, 0.8)',
        fontSize: 48,
     
      }}
    />
  </Box>

  {/* Right Side Content */}
  <CardContent sx={{display:{xs:"none",md:"block"}}}>
    <Typography variant="body1" sx={{ mb: 2,color:Colors.PARA_COLOR ,fontFamily:Nunito.style.fontFamily}}>
      Lumen glasses feel invisible, yet make everything around me smarter and sharper.
    </Typography>

    <Typography
      variant="subtitle1"
      sx={{ fontWeight: "bold", cursor: "pointer" ,color:Colors.BLACK,fontFamily:Nunito.style.fontFamily}}
    >
      Watch video &gt;
    </Typography>
  </CardContent>
</Card>

            </Box>
          </Box>
    </Container>
</Box>
  )
}

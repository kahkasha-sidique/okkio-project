"use client";

import { Colors } from '@/utils/enum';
import { Nunito } from '@/utils/font';

import { Box, Button, Card, CardContent, CardMedia, Container, Link, Typography } from '@mui/material'

import React from 'react'

export default function Aboutbanner() {
  return (
<Box sx={{width: "100%",
        minHeight: { xs: "60vh", md: "105vh", lg: "95vh" },
        py: { xs: 5},  px:{xs:1,md:0},pt:{xs:2,md:2},pb:{xs:0,md:9}}}>
    <Container maxWidth="lg" disableGutters>
          <Box
            sx={{
             width:"100%",
              height: { xs: 400, md: 680 },
              
              borderRadius: "30px",
              overflow: "hidden",
              display: "flex",
             
              justifyContent: {xs:"flex-end",md:"flex-start"},
             
              
               pb:{xs:2,md:4},
             pt:{xs:4,sm:"auto"},
              backgroundImage: `url('/images/about/about-banner.jpg')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
           flexDirection: { xs: "column", sm: "row" },
             alignItems: { sm: "flex-end" }
            
            }}
          >
            
            <Box sx={{  px: 3, pb:3}}>
              <Typography

                variant="h3"
                fontWeight={700}
                sx={{ mb: 2, fontSize: { xs: "29px", md: "60px" },color: Colors.BLACK , fontFamily:Nunito.style.fontFamily}}
              >
               About our AI
                <br />
        Company
              </Typography>
    
              <Typography
             
                sx={{
                  
                  maxWidth: {md:350,xs:230},
                  
                  opacity: 0.8,
                  fontSize: { xs: "14px", md: "16px" },
                  color:Colors.PARA_COLOR,
                   fontFamily:Nunito.style.fontFamily
                }}
              >
                Lorem ipsum dolor sit amet consectetur vel pharetra nulla a
                varius ac cras et est nec elementum ut facilisi tortor mi duis non.
              </Typography>
    
            </Box>
             
          </Box>
    </Container>
</Box>
  )
}

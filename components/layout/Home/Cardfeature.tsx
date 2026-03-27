"use client";

import { Colors} from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Container, Typography } from '@mui/material'
import React from 'react'

export default function Cardfeature() {

    const carddata = [
  {
    name: "Smart design",
    image: "feature-image (3).png",
    image1:"feature-image (1).svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
  {
    name: "easy-to-use app",
    image: "feature-image (1).png",
      image1:"feature-image (2).svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  }, {
    name: "Streamlined fit",
    image: "feature-image (2).png",
      image1:"feature-image (3).svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
];
  return (
    <Box sx={{
       
        width: "100%",
        minHeight: { xs: "150vh", md: "95vh", lg: "85vh" },
        py: { xs: 4, md: 4}, 
        px:{xs:2,md:0}
      }}>
        <Container maxWidth="lg" disableGutters sx={{ width:"100%", display: "flex", alignItems: "center",flexDirection:"column"}}>
                <Box sx={{width:"100%",display:"flex",alignItems: { xs: "center", sm: "center" },justifyContent:"space-between",mb:4,flexDirection: { xs: "column", sm: "row" },gap: { xs: 2, sm: 0 }}}>
          <Typography  sx={{ color: "black",fontWeight:"bold",fontSize:{xs:"28px",md:"50px"},fontFamily:Nunito.style.fontFamily }}>
            More features
          </Typography>
          
           <Button
    variant="outlined"
    size='large'
    sx={{ backgroundColor: "black", color: "white", borderRadius: "20px" ,border:"none",  alignItems: { xs: "center", sm: "auto" },fontFamily:Nunito.style.fontFamily,textTransform:"capitalize"}}
  >
    Reserve now
  </Button>
  </Box>
      <Box sx={{width:"100%",  display: "flex",
          alignItems: "center",flexDirection: { xs: "column", sm: "row" },
          }} >
        {carddata.map((item,i)=>(
        <Box key={i} sx={{width:"100%"}}>
        <Typography sx={{fontSize:"20px",fontWeight:"bold",mb:4,textTransform:"uppercase",fontFamily:Nunito.style.fontFamily}}>{item.name}</Typography>
      <Card sx={{ maxWidth: "90%",maxHeight:"auto",boxShadow:"none"}}>
      <CardActionArea>
        <CardMedia
          component="img"
          
          image={`/images/home/cardfeature/${item.image}`}
          alt={item.name}
          sx={{borderRadius:5,height:{md:430,xs:330},width:"100%"}}
        />
        <Box
  sx={{
    position: 'absolute',
    top: 10,
    left: 10,
    width: 60,
    height: 60,
    borderRadius: '20%',
    bgcolor: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  }}
>
  <img
    src={`/images/home/cardfeature/${item.image1}`}
    alt="icon"
    style={{ width: 50, height: 50, objectFit: 'contain' }}
  />
</Box>

        
        <CardContent>
          
          <Typography variant="body2" sx={{ color: Colors.PARA_COLOR ,fontFamily:Nunito.style.fontFamily,fontSize:"16px"}}>
            {item.para}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
       
        </Box>
        ))}
      </Box>
        </Container>
    </Box>
  )
}


"use client";



import { Nunito } from '@/utils/font';
import { Avatar, Box, Button, ButtonGroup, Container, Typography } from '@mui/material'
import Image from 'next/image';
import React, { useState } from 'react'

export default function Buttondata() {


  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

const buttonname = [
  {
    name: "John Carter",
    image: "converra.svg"
  },
  {
    name: "Sophie Moore",
    image: "nexora.svg"
  },
  {
    name: "Matt Cannon",
    image: "vireon.svg"
  }
];
const buttondata = [
  {
    name: "John Carter",
    image: "john-carter.png",
      image1:"double-comma.svg",
    para1: "Lumen glasses help me stay focused without distractions. I get subtle updates, directions, and reminders—without breaking my workflow",
    para2: "VP of Design at Converra"
  },
  {
    name: "Sophie Moore",
    image: "sophie-moore.png",
      image1:"double-comma.svg",
    para1: "With Lumen, I stay in the moment. It gives me quick insights, gentle nudges, and real-time support—without interrupting my focus or daily rhythm",
    para2: "VP of AI at Converra"
  },
  {
    name: "Matt Cannon",
    image: "matt-cannon.png",
    image1:"double-comma.svg",
    para1: "Lumen glasses keep my mind clear and hands free. I get context, cues, and helpful guidance—without needing to pause or switch devices constantly",
    para2: "VP of Engineering at Vireon"
  }
];



  return (
<Box  sx={{
       
        width: "100%",
        minHeight: { xs: "120vh", md: "90vh", lg: "80vh" },
        py: { xs: 4, md: 4}, 
        px:{xs:2,lg:40,md:20,sm:2},
        
      }}>
<Container disableGutters maxWidth="lg" sx={{display:"flex",width:"100%",alignItems:"center",flexDirection:"column"}}>
 
  <Box sx={{width:"100%"}} >
 
       <Box
       key={selectedIndex}
      sx={{
         animation: "slideUp 1s ease",
    "@keyframes slideUp": {
      from: {
        opacity: 0,
        transform: "translateY(100px)",
      },
      to: {
        opacity: 1,
        transform: "translateY(0px)",
      },
    },
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        {/* Quote Icon */}
        <Avatar
           src={`/images/home/buttondata/${buttondata[selectedIndex].image1}`}
    alt={buttondata[selectedIndex].name}
            sx={{height: 30 ,width:30}}
          />

        {/* Main Text */}
        <Typography
          
          sx={{
            fontWeight: "bold",
            lineHeight: 1.3,
            mb: 5,
            fontSize: {
              xs: '1.2rem',
              sm: '1.6rem',
              md: '2rem',
            },
            fontFamily:Nunito.style.fontFamily
          }}
        >
          {buttondata[selectedIndex].para1}
        </Typography>

        {/* Profile Section */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Avatar
           src={`/images/home/buttondata/${buttondata[selectedIndex].image}`}
    alt={buttondata[selectedIndex].name}
            sx={{ width: 56, height: 56 }}
          />

          <Box>
            <Typography fontWeight={600} sx={{fontFamily:Nunito.style.fontFamily}}>
            {buttondata[selectedIndex].name}
            </Typography>
            <Typography  sx={{fontFamily:Nunito.style.fontFamily}}>
               {buttondata[selectedIndex].para2}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>

  </Box>
  <Box sx={{width: "100%", display: "flex", gap: 2,flexWrap:"wrap",justifyContent:"center"}}>
{buttonname.map((item, i) => {
  const isOtherHovered =
    hoveredIndex !== null && hoveredIndex !== i;

  return (
    <ButtonGroup key={i} size="large" aria-label="Basic button group">
      <Button
        sx={{
          width: 280,
          height: 120,
          fontWeight: "bold",
          fontSize: { lg: "16px" },
          textTransform: "capitalize",
          color: "black",
          borderRadius: 5,
          display: "flex",
          flexDirection: "column",
          border: "1px solid grey",
          filter: isOtherHovered ? "blur(4px)" : "blur(0px)",
          transition: "filter 0.3s ease",
          fontFamily:Nunito.style.fontFamily
        }}
        onMouseEnter={() => setHoveredIndex(i)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={()=>setSelectedIndex(i)}
      >
        {item.name}
        <img
         src={`/images/home/buttondata/${item.image}`}
          alt={item.name}
          style={{
            borderRadius: "50%",
            objectFit: "cover",
            maxWidth: "100%",
          }}
        />
      </Button>
    </ButtonGroup>
  );
})}

</Box>

</Container>
</Box>
  )
}

"use client";

import { Colors} from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { Box,  Button,  Container, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useState } from 'react'



export default function Sleeker() {
const notification=["Notification display","Voice assistant control","Real-time translation","Photo&video capture"]
const image=["slikker (3).png","slikker (5).png","slikker (6).png","slikker (4).png"]



  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [imageselect,setImageSelect]=useState(0)
const [expandedIndex, setExpandedIndex] = useState<number | null>(null);


  return (
    <Box
      sx={{
       
        width: "100%",
        minHeight: { xs: "135vh", md: "100vh", lg: "90vh" },
        py: { xs: 2, md: 9}, 
        px:{xs:2,md:0}
      }}
    >
      <Container   disableGutters  maxWidth="lg" sx={{ width:"100%", display: "flex", alignItems: "center",flexDirection:"column"}}>
        <Box sx={{width:"100%",display:"flex",alignItems: { xs: "flex-start", sm: "center" },justifyContent:"space-between",mb:4,flexDirection: { xs: "column", sm: "row" },gap: { xs: 2, sm: 0 }}}>
          <Typography  sx={{ color: Colors.BLACK,fontWeight:"bold",fontSize:{xs:"28px",md:"50px"} ,fontFamily:Nunito.style.fontFamily}}>
            Smarter tech, sleeker vision
          </Typography>
          
           <Button
    variant="outlined"
    size='large'
    sx={{ backgroundColor: "black", color: "white", textTransform:"capitalize",borderRadius: "20px" ,border:"none",  alignSelf: { xs: "flex-start", sm: "auto" },fontFamily:Nunito.style.fontFamily}}
  >
    Reserve now
  </Button>
  </Box>
        
         <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "flex-start",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        gap: { xs: 4, md: 0 },
      }}
    >
    
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          display: "flex",
          alignItems: "flex-start",
          flexDirection: "column",
          gap: 4,
          mt: { xs: 4, md: 10},
        }}
      >
        {notification.map((noti, i) => {
          
          const isOtherHovered =
            hoveredIndex !== null && hoveredIndex !== i;

          return (
            <Box
              key={i}
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom:
                  i !== notification.length - 1
                    ? "1px solid grey"
                    : "none",
                pb: 1,
                filter: isOtherHovered ? "blur(4px)" : "blur(0px)",
transition: "filter 0.3s ease",

              }}
               onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
            >
              <Typography
                sx={{
                  color: Colors.HEADING_COLOR,
                  fontSize: { xs: "16px", md: "20px" },
                  pb:5,
                  fontFamily:Nunito.style.fontFamily,
                  fontWeight:600
                }}
              >
                {noti}
              </Typography>
           {expandedIndex === i && (
  <Typography
    sx={{
      fontSize:{md:"15px",xs:"10px"},
      color: Colors.PARA_COLOR,
      pb:{md:5,pb:8},
      width: { xs: "100%", md: "50%" },
      fontFamily:Nunito.style.fontFamily
    }}
  >
     Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim ut nisl et nibh mauris quam a aenean erat sit leo lacus nulla in velit odio eget.
  </Typography>
)}
              <Box
                sx={{
                  color: Colors.HEADING_COLOR,
                  fontWeight: "bold",
                  fontSize: { xs: "20px", md: "24px" },
                  pb:5,
                  cursor: "pointer",
                }}
               
               onClick={() => {
    setImageSelect(i);
    setExpandedIndex(expandedIndex === i ? null : i);
  }} 
              >
                 {expandedIndex === i ? "−" : "+"}
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Image */}
      <Box
        sx={{
          width: { xs: "100%", md: "50%" },
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "center", md: "flex-end" },
          mt: { xs: 4, md: 0 },
        }}
      >
        <Image
      src={`/images/home/sleeker/${image[imageselect]}`}
          alt="slikker"
          width={550}
          height={600}
          style={{
            borderRadius: "16px",
            maxWidth: "100%",
            height: "auto",
          }}
        />
      </Box>
    </Box>
      </Container>
    </Box>
  )
}


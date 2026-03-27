"use client";

import { Colors } from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { ExpandMore } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Box,  Button,  Container, Divider, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useState } from 'react'



export default function Aboutquestion() {
const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);


     const notification = [
  {
    number: "01",
    heading:"How long have you been in business?",
    para:"Lorem ipsum dolor sit amet consectetur et ullamcorper morbi lectus fermentum viverra malesuada consequat."
  },
    {
    number: "02",
    heading:"How long does the battery last?",
    para:"Lorem ipsum dolor sit amet consectetur et ullamcorper morbi lectus fermentum viverra malesuada consequat."
  },  {
    number: "03",
    heading:"Are they compatible with my smartphone or device?",
    para:"Lorem ipsum dolor sit amet consectetur et ullamcorper morbi lectus fermentum viverra malesuada consequat."
  },  {
    number: "04",
    heading:"How do I clean and maintain my Lumen glasses?",
    para:"Lorem ipsum dolor sit amet consectetur et ullamcorper morbi lectus fermentum viverra malesuada consequat."
  },
];



 

const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const handleChange =
    (index: number) =>
    (_: any, isExpanded: boolean) => {
      setExpandedIndex(isExpanded ? index : null);
    };


  return (
    <Box
      sx={{
       
        width: "100%",
        minHeight: { xs: "125vh", md: "100vh", lg: "90vh" },
       py:{md:8,xs:6},
        px:{xs:2,md:0}
      }}
    >
      <Container   disableGutters  maxWidth="lg" sx={{ width:"100%", display: "flex", alignItems: "center",flexDirection:"column"}}>
        <Box sx={{width:"100%",display:"flex", alignItems: { xs: "center", sm: "center" },justifyContent:"space-between",flexDirection: { xs: "column", sm: "row" },gap: { xs: 2, sm: 0 }}}>
          <Typography  sx={{ color: Colors.BLACK,fontWeight:"bold",fontSize:{xs:"28px",md:"50px"},textAlign:{xs:"center",md:"left"}, fontFamily:Nunito.style.fontFamily}}>
          Got questions?<br/> We've got answers!
          </Typography>
          
      <Typography  sx={{ color: Colors.PARA_COLOR,fontSize:{xs:"14px",md:"18px"} ,  maxWidth: {md:500,xs:700},textAlign:{xs:"center",md:"left"}, fontFamily:Nunito.style.fontFamily}}>
           Lorem ipsum dolor sit amet consectetur vel pharetra nulla a varius ac cras et est nec elementum ut facilisi tortor mi.
          </Typography>
  </Box>
        
             <Box sx={{ width: "100%", mt: 6 }}>
          {notification.map((noti, i) => {
                                 const isOtherHovered =
    hoveredIndex !== null && hoveredIndex !== i;
    return(
            <React.Fragment key={i}>
              <Accordion
                expanded={expandedIndex === i}
                onChange={handleChange(i)}
                elevation={0}
                sx={{
                  bgcolor: "transparent",
                  "&:before": { display: "none" },
    //               transform: {md:isOtherHovered ? "scale(1.05)" : "scale(1)",xs:"none"},
    // transition: "transform 0.4s ease",
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
              <AccordionSummary
  
  sx={{
    px: 0,
    py: 3,
    display: "flex",
    justifyContent: "center",
  }}
>
  <Box
    sx={{
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent:"space-between"
    }}
  >
    {/* Number Left */}
    <Typography
      sx={{
        color: Colors.HEADING_COLOR,
        fontSize: "16px",
        width: 60,
         fontFamily:Nunito.style.fontFamily
      }}
    >
      {noti.number}
    </Typography>

    {/* Center Content */}
    <Box  sx={{
      width: "100%",
      maxWidth: 800,
       pl: { xs: 2, md: 15 },
    }}>
  
      <Typography
        sx={{
          fontSize: { xs: "20px", md: "23px" },
         
        maxWidth: 800,
          color:
            expandedIndex === i
              ? Colors.BLACK
              : Colors.HEADING_COLOR,
          fontWeight: expandedIndex === i ? 600 : 400,
            fontFamily:Nunito.style.fontFamily
        }}
      >
        {noti.heading}
      </Typography>

      {expandedIndex === i && (
        <Typography
          sx={{
           
            fontSize: { md: "15px", xs: "12px" },
            color: Colors.PARA_COLOR,
            maxWidth: 500,
        fontFamily:Nunito.style.fontFamily
            
          }}
        >
          {noti.para}
        </Typography>
      )}
     </Box>

    {/* Open / Close Right */}
    <Typography
      sx={{
        width: 80,
        textAlign: "right",
         color:
            expandedIndex === i
              ? Colors.BLACK
              : Colors.HEADING_COLOR,
               fontFamily:Nunito.style.fontFamily
      }}
    >
      {expandedIndex === i ? "Close" : "Open"}
    </Typography>
  </Box>
</AccordionSummary>




               
              </Accordion>

              <Divider/>
            </React.Fragment>
          )
})}
        </Box>
      </Container>
    </Box>
  )
}
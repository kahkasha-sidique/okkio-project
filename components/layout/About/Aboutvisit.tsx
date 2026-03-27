"use client";

import { Colors } from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { ExpandMore } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Box,  Button,  Container, Divider, Typography } from '@mui/material'
import Image from 'next/image'
import React, { useState } from 'react'



export default function Aboutvisit() {

const image=["about-visit (1).png","about-visit (2).png","about-visit (3).png"]
  const [imageselect,setImageSelect]=useState(0)
     const aboutvisit = [
  {
    name: "New York,NY",
    para:"Lorem ipsum dolor sit amet consectetur eget ut eu in metus sed mattis fringilla.",
    email:"newyork@gadget.com"
  },
  {
    name: "San Francisco,CA",
    para:"Lorem ipsum dolor sit amet consectetur eget ut eu in metus sed mattis fringilla.",
    email:"sanfrancisco@gadget.com"
  },{
    name: "London,UK",
    para:"Lorem ipsum dolor sit amet consectetur eget ut eu in metus sed mattis fringilla.",
    email:"london@gadget.com"
  },
];

const [expandedIndex, setExpandedIndex] = useState<number | null>(0);


  const handleChange = (index: number) => () => {
  setExpandedIndex(index);
};
  return (
    <Box
      sx={{
       
          width: "100%",
          minHeight: { xs: "150vh", md: "110vh", lg: "100vh" },
          py: { xs: 5, md: 9}, 
          px:{xs:2,md:0}
      }}
    >
      <Container   disableGutters  maxWidth="lg" sx={{ width:"100%", display: "flex", alignItems: "center",flexDirection:{xs:"column-reverse",md:"row"},gap:4}}>
     <Box
  sx={{
    width: "100%",
    display: "flex",
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
  
    borderRadius: {xs:10,md:15},
    overflow: "hidden"
  }}
>
  <Image
    src={`/images/about/${image[imageselect]}`}
    alt="slikker"
    width={1200}
    height={300}
    style={{
      width: "100%",
      height: "auto"
    }}
  />
</Box>

        
         <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: {md:"flex-start",xs:"center"},
        justifyContent: "center",
       backgroundColor:Colors.BACKGROUND_COLOR,
          borderRadius: {xs:10,md:15},
       flexDirection:"column",
       overflow:"hidden",
       py: { xs: 5, md: 13}, 
        px:{xs:2,md:7}
      }}
    >
        
    <Typography sx={{fontSize:{md:"47px",xs:"32px"},fontWeight:"bold", fontFamily:Nunito.style.fontFamily}}>Visit a Lumen AI showroom near you</Typography>

  
  <Box  sx={{pt:{md:15,xs:2}}}>
              {aboutvisit.map((noti, i) => (
            <React.Fragment key={i}>
              <Accordion
                expanded={expandedIndex === i}
                onChange={handleChange(i)}
                elevation={0}
                sx={{
                    
                  bgcolor: "transparent",
                  "&:before": { display: "none" },
                borderBottom:
                  i !== aboutvisit.length - 1
                    ? "1px solid grey"
                    : "none",
                    
                }}
                          onClick={() => {
    setImageSelect(i);
 
  }} 
              >
              <AccordionSummary
   expandIcon={<ExpandMore />}
  sx={{
 
    display: "flex",
    justifyContent: "center",
    
  }}
>
  <Box
    sx={{
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent:"space-between",
      
    }}
  >
  

    {/* Center Content */}
    <Box  sx={{
      width: "100%",
      maxWidth: 500,
      display: "flex",
    flexDirection: "column",
    gap: 1.5
    
    }}>
  
      <Typography
        sx={{
          fontSize: { xs: "23px", md: "23px" },
         
        maxWidth: 800,
         fontFamily:Nunito.style.fontFamily,
          color:
            expandedIndex === i
              ? Colors.BLACK
              : Colors.HEADING_COLOR,
          fontWeight: expandedIndex === i ? 600 : 600,
           
        }}
      >
        {noti.name}
      </Typography>

      {expandedIndex === i && (
        <>
        <Typography
          sx={{
           
            fontSize: { md: "15px", xs: "13px" },
            color: Colors.PARA_COLOR,
            maxWidth: 500,
          fontFamily:Nunito.style.fontFamily
            
          }}
        >
          {noti.para}
        </Typography>
         <Typography
          sx={{
           
            fontSize: { md: "15px", xs: "12px" },
            fontWeight:"bold",
            color: Colors.BLACK,
            maxWidth: 500,
          fontFamily:Nunito.style.fontFamily
            
          }}
        >
          {noti.email}
        </Typography>
        </>
      )}
     </Box>


   
  </Box>
</AccordionSummary>
               
              </Accordion>

             
            </React.Fragment>
          
))}
     

  </Box>
  
    </Box>
      </Container>
    </Box>
  )
}


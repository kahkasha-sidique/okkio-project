"use client";

import { Colors} from '@/utils/enum'
import { Nunito } from '@/utils/font';
import { Box, Container, Typography } from '@mui/material'
import Image from 'next/image'
import { useState } from 'react';


export default function Teamintro() {
 const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
     const teamintro = [
  {
    name: "John Carter",
    image: "team-intro (1).png",
    para:"CEO & Founder"
  },
   {
    name: "Matt Cannon",
    image: "team-intro (3).png",
    para:"VP of Artificial Intelligence"
  },  
  {
    name: "Sophie Moore",
    image: "team-intro (4).png",
    para:"Lead UX Designer"
  },
    {
    name: "Lily Woods",
    image: "team-intro (2).png",
    para:"Head of Optical Engineering"
  },
];
  return (
   <Box sx={{ width: "100%",
        minHeight: { xs: "135vh", md: "90vh", lg: "80vh" },
        py: { xs: 4, md: 4}, 
        px:{xs:2,md:0}}}>
          
        <Container maxWidth="lg" disableGutters>
                      <Box sx={{width:"100%",display:"flex",alignItems: "center",justifyContent:"center",mb:4,flexDirection: { xs: "column", sm: "column" },gap: { xs: 2, sm: 0 },px:{xs:0,md:44}}}>
          <Typography  sx={{ color: Colors.BLACK,fontWeight:"bold",fontSize:{xs:"28px",md:"50px"}, fontFamily:Nunito.style.fontFamily }}>
           Meet our team
          </Typography>
          <Typography  sx={{ color: Colors.PARA_COLOR,fontSize:{xs:"14px",md:"18px"},textAlign:"center", fontFamily:Nunito.style.fontFamily}}>
          Lorem ipsum dolor sit amet consectetur vel pharetra nulla a varius ac cras et est nec elementum ut facilisi tortor mi.
          </Typography>     
  </Box>
                      <Box sx={{width:"100%",display:"flex",alignItems: "center",justifyContent:"center",flexDirection: { xs: "column",md:"row" },gap:4}}>
                        {teamintro.map((item,i)=>{
                                  const isOtherHovered =
    hoveredIndex !== null && hoveredIndex !== i;
    return(
        <Box  key={i} sx={{width:"100%",transform: {md:isOtherHovered ? "scale(1)" : "scale(1.05)",xs:"none"},
    filter: isOtherHovered ? "blur(4px)" : "blur(0px)", transition: "transform 0.4s ease, filter 0.4s ease",}} onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}>
             <Image
                        src={`/images/about/${item.image}`}
                        alt="slikker"
                        width={280}
          height={280}
                        style={{ objectFit: "cover" ,borderRadius:30}}
                        
                      />
                      <Typography sx={{color:Colors.BLACK,fontSize:21,fontWeight:700,pt:2, fontFamily:Nunito.style.fontFamily}}>{item.name}</Typography>
                      <Typography sx={{color:Colors.PARA_COLOR,fontSize:16,fontWeight:600, fontFamily:Nunito.style.fontFamily}}>{item.para}</Typography>
          </Box>  
                        );
})}
  </Box>
 
        </Container>
    </Box>
  )
}

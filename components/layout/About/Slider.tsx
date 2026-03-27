"use client"

import { Colors } from "@/utils/enum"
import { Box, Card, CardActionArea, CardContent, CardMedia, Container, IconButton, Typography } from "@mui/material"
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { ArrowBack, ArrowForward } from "@mui/icons-material";
import CountUp from "react-countup";
import { Nunito } from "@/utils/font";





export default function Slider() {
     const productcarddata = [
  {
    name: "Innovation",
    image: "innovation.svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
  {
    name: "Accuracy",
    image: "accuracy.svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
  {
    name: "Trust",
    image: "trust.svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
  {
    name: "Scalability",
    image: "scalibility.svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
  {
    name: "Communication",
    image: "communication.svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  
  },
  {
    name: "Efficiency",
    image: "efficiency.svg",
    para:" Lorem ipsum dolor sit amet consectetur nunc odio lectus id iaculis suspendisse eget congue tortor et et amet dignissim."
  },
];


const arrowStyle = {
  width: {md:50,xs:35},
  height: {md:50,xs:35},
  border: "1px solid #000",
  borderRadius: "50%",
};
  return (
    <Box sx={{ width: "100%",
        minHeight: { xs: "90vh", md: "80vh", lg: "70vh" },
        py: { xs: 4, md: 4}, 
        px:{xs:2,md:0}}} >
        <Container maxWidth="lg" disableGutters>
           <Box sx={{width:"100%",display:"flex",justifyContent:"space-between",flexDirection: "row",gap: { xs: 2, sm: 0 }}}>
            <Box>
                   <Typography  sx={{ color: Colors.BLACK,fontWeight:"bold",fontSize:{xs:"28px",md:"50px"}, fontFamily:Nunito.style.fontFamily}}>
                   Guided by what matters
                   </Typography>
                   
               <Typography  sx={{ color: Colors.PARA_COLOR,fontSize:{xs:"14px",md:"16px"} ,  maxWidth: {md:450,xs:700}, fontFamily:Nunito.style.fontFamily}}>
                    Lorem ipsum dolor sit amet consectetur vel pharetra nulla a varius ac cras et est nec elementum ut facilisi tortor mi.
                   </Typography>
                   </Box>
                    
                     <Box sx={{ display: {md:"flex",xs:"none"}, gap: 2 ,pt:8}}>

    <IconButton className="custom-prev" sx={arrowStyle}>
      <ArrowBack />
    </IconButton>

    <IconButton className="custom-next" sx={arrowStyle}>
      <ArrowForward/>
    </IconButton>
  </Box>
           </Box>
         <Box sx={{width:"100%",  display: "flex",
          alignItems: "center",flexDirection:"row",gap:2, pt: { xs: 4, md: 5} ,pl:0}}>
          <Swiper
          modules={[Navigation]}
  navigation={{
    prevEl: ".custom-prev",
    nextEl: ".custom-next",
  }}
  spaceBetween={30}
  breakpoints={{
    0: { slidesPerView: 1 },
    600: { slidesPerView: 2 },
    900: { slidesPerView: 3 },
    1200: { slidesPerView: 4 },
  }}
        >
          {productcarddata.map((item, i) => (
           <SwiperSlide key={i}>
  <Card
    sx={{
      p: 4,
      borderRadius: 6,
      background: "#f9f9f9",
      boxShadow: "none",
      position: "relative",   // 👈 IMPORTANT
      minHeight: {md:230,xs:190},
     
    }}
  >
    {/* 🔵 Icon Box */}
    <Box
      sx={{
        position: "absolute",
        top: 24,
        right: 24,
        width: 45,
        height: 45,
        borderRadius: "16px",
        bgcolor: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <img
        src={`/images/about/${item.image}`}
        alt="icon"
        style={{ width: 38, height: 38 }}
      />
    </Box>

    <CardContent sx={{ p: 0 }}>
      <Typography variant="h6" fontWeight="bold" mb={2} sx={{pb:6, fontFamily:Nunito.style.fontFamily}}>
        {item.name}
      </Typography>

      <Typography sx={{color:Colors.PARA_COLOR, fontFamily:Nunito.style.fontFamily}}>
        {item.para}
      </Typography>
    </CardContent>
  </Card>
</SwiperSlide>
          ))}
        </Swiper>
         </Box>
                         <Box sx={{ display: {md:"none",xs:"flex",justifyContent:"center",alignItems:"center"}, gap: 2 ,pt:3}}>
                        
    <IconButton className="custom-prev" sx={arrowStyle}>
      <ArrowBack />
    </IconButton>

    <IconButton className="custom-next" sx={arrowStyle}>
      <ArrowForward/>
    </IconButton>
  </Box>
        </Container>
    </Box>
  )
}

"use client";

import { Colors } from "@/utils/enum";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { ArrowBack, ArrowForward } from "@mui/icons-material";
import { Nunito } from "@/utils/font";

export default function Productcard() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const productcarddata = [
    {
      name: "Lumen",
      image: "product-card (1).png",
      para: "Lorem ipsum dolor sit amet consectetur vel pharetra nulla.",
    },
    {
      name: "Lumen R2",
      image: "product-card (2).png",
      para: "Lorem ipsum dolor sit amet consectetur vel pharetra nulla.",
    },
    {
      name: "Lumen R3",
      image: "product-card (12).png",
      para: "Lorem ipsum dolor sit amet consectetur vel pharetra nulla.",
    },
    {
      name: "Lumen R4",
      image: "product-card (2).png",
      para: "Lorem ipsum dolor sit amet consectetur vel pharetra nulla.",
    },
  ];

  const arrowStyle = {
    width: { md: 50, xs: 35 },
    height: { md: 50, xs: 35 },
    border: "1px solid #000",
    borderRadius: "50%",
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: { xs: "90vh", md: "105vh", lg: "95vh" },
        py: { xs: 4, md: 4 },
        px: { xs: 2, md: 0 },
      }}
    >
      <Container maxWidth="lg" disableGutters>
        {/* Heading */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            mb: 4,
            gap: 2,
            px: { xs: 0, md: 35 },
          }}
        >
          <Typography
            sx={{
              color: Colors.BLACK,
              fontWeight: "bold",
              fontSize: { xs: "28px", md: "50px" },
              textAlign: "center",
              fontFamily:Nunito.style.fontFamily
            }}
          >
            Find your perfect fit
          </Typography>

          <Typography
            sx={{
              maxWidth:600,
              color: Colors.PARA_COLOR,
              fontSize: { xs: "14px", md: "18px" },
              textAlign: "center",
          
              fontFamily:Nunito.style.fontFamily
            }}
          >
            Lorem ipsum dolor sit amet consectetur vel pharetra nulla a varius ac
            cras et est nec elementum ut facilisi tortor mi.
          </Typography>
        </Box>

        {/* Swiper */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            flexDirection: { xs: "row", sm: "row" },
            gap: 2,
          }}
        >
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
              900: { slidesPerView: 2 },
              1200: { slidesPerView: 2 },
            }}
          >
            {productcarddata.map((item, i) => {
              const isBlurred = hoveredIndex !== null && hoveredIndex !== i;

              return (
                <SwiperSlide key={i}>
                  <Box sx={{ width: "100%" }}>
                    <Card
                      sx={{
                        maxWidth: "95%",
                        background: Colors.BACKGROUND_COLOR,
                        border: "2px solid #f9f9f9",
                        boxShadow: "none",
                        borderRadius: 4,
                        cursor: "pointer",
                        transform: isBlurred ? "scale(0.95)" : "scale(1.05)",
                        filter: isBlurred ? "blur(2px)" : "blur(0px)",
                        transition: "transform 0.4s ease, filter 0.4s ease",
                      }}
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <CardActionArea>
                        <CardMedia
                          component="img"
                          image={`/images/home/productcard/${item.image}`}
                          alt={item.name}
                          sx={{
                            height: { md: 370, xs: 210 },
                            width: "100%",
                            objectFit: "cover",
                          }}
                        />
                        <CardContent
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            height: { md: "120px" },
                          }}
                        >
                          <Typography gutterBottom variant="h5" sx={{ fontFamily:Nunito.style.fontFamily}}>
                            {item.name}
                          </Typography>

                          <Typography sx={{ color: Colors.PARA_COLOR , fontFamily:Nunito.style.fontFamily}}>
                            {item.para}
                          </Typography>

                          <Typography
                            sx={{ fontWeight: "bold", cursor: "pointer", fontFamily:Nunito.style.fontFamily }}
                          >
                            Learn more &gt;
                          </Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </Box>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Box>

        {/* Swiper Navigation Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap:130,
            pt: 3,
            textAlign:"center"
          }}
        >
          <IconButton className="custom-prev" sx={arrowStyle}>
            <ArrowBack />
          </IconButton>

          <IconButton className="custom-next" sx={arrowStyle}>
            <ArrowForward />
          </IconButton>
        </Box>

        {/* Reserve Button */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            py: 4,
          }}
        >
          <Button
            variant="outlined"
            size="large"
            sx={{
              backgroundColor: "black",
              color: "white",
              borderRadius: "20px",
              border: "none",
              textTransform:"capitalize"
            }}
          >
            Reserve now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
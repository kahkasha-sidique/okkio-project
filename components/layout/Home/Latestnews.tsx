"use client";

import { Colors} from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { ArrowBackIosNew, ArrowForward, ArrowForwardIos, ModeEdit, Settings, Star } from '@mui/icons-material';
import { Box, Button, Container, IconButton, TextField, Typography, useMediaQuery, useTheme } from '@mui/material'
import { usePathname, useRouter } from 'next/navigation';

import React, { useState } from 'react'

export default function Latestnews() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const pathname = usePathname()

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [categoryHoveredIndex, setCategoryHoveredIndex] = useState<number | null>(null);
  const news = [
    {
      para: "Merging style and intelligence in everyday smart eyewear",
      button1: "Articles",
      button2: "Oct 28,2025",
      para1: pathname !== "/" ? "Lorem ipsum dolor sit amet consectetur vel pharetra nulla" : ""
    },
    {
      para: "Exploring AR navigation with Lumen glasses in daily life",
      button1: "Resources",
      button2: "Oct 28,2025",
      para1: pathname !== "/" ? "Lorem ipsum dolor sit amet consectetur vel pharetra nulla" : ""
    }, {
      para: "How the Lumen app enhances your AI glasses workfloxw",
      button1: "News",
      button2: "Oct 28,2025",
      para1: pathname !== "/" ? "Lorem ipsum dolor sit amet consectetur vel pharetra nulla" : ""
    }
  ];
  const filterdNews = pathname === "/" ? news : news.slice(0, 2)

  const newsButton=[
    {para:"Articles",
      icon:<ModeEdit sx={{ fontSize: 18 }} />,
      icon1:<ArrowForwardIos sx={{ fontSize: 16 }} />
    },
     {para:"News",
      icon:<Star sx={{ fontSize: 18 }} />,
        icon1:<ArrowForwardIos sx={{ fontSize: 16  }} />
    },
     {para:"Resources",
      icon:<Settings sx={{ fontSize: 18 }} />,
        icon1:<ArrowForwardIos sx={{ fontSize: 16 }} />
    },
  ]

  return (
   <Box
  sx={{
    width: "100%",
    display: "flex",
    flexDirection: { xs: "column", md: "column" },
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: { xs: 4, md: 0 },
  }}
>
  <Container maxWidth="lg" disableGutters>

   <Box sx={{ width: "100%", display: pathname === "/" ? "flex" : "", alignItems: pathname === "/" ? "center" : "", justifyContent: pathname === "/" ? "center" : "", mb: 4, flexDirection: { xs: "column", sm: "column" }, gap: { xs: 2, sm: 0 }, px: { xs: 0, md: pathname === "/" ? 44 : 0 } }}>
          <Typography sx={{ color: "black", fontWeight: "bold", fontSize: { xs: "33px", md: "50px" } ,fontFamily:Nunito.style.fontFamily}}>
            Latest news
          </Typography>
          <Typography sx={{ color: Colors.PARA_COLOR,fontFamily:Nunito.style.fontFamily, fontSize: { xs: "14px", md: "18px" }, textAlign: pathname === "/" ? "center" : "left", maxWidth: pathname === "/" ? 600 : 600 }}>
            Lorem ipsum dolor sit amet consectetur vel pharetra nulla a varius ac cras et est nec elementum ut facilisi tortor mi.
          </Typography>
        </Box>

   <Box
  sx={{
    width: "100%",
    display: "flex",
    flexDirection: { xs: "column", md: "row" },
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: { xs: 4, md: 0 },
  }}
>
  {/*  LEFT SIDE */}
  <Box
    sx={{
      width: { xs: "100%", md: "80%" },
      display: "flex",
      flexDirection: "column"
    }}
  >

    {/*  BANNER */}
    <Box
      sx={{
        order: { xs: 1, md: 1 },
        position: "relative",
        width: "100%",
        height: { xs: 250, md: 520 },
        borderRadius: "16px",
        backgroundImage: `url('/images/home/latest-news/latest-news.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      border:"2px solid lightgrey",
        px: 3
      }}
    >
      <IconButton
                sx={{
                  position: "absolute",
                  top: { md: "85%", xs: "193%" },
                  left: { md: "88%", xs: "85%" },
                  backgroundColor: "rgba(255, 255, 255, 0.6)",
                  color: "black",

                  width: { md: 50, xs: 30 },
                  height: { md: 50, xs: 30 },
                  borderRadius: "50%",
                }}
              >
                <ArrowForward sx={{ fontSize: 18 }} />
              </IconButton>
              <Box sx={{ pt: { md: 4, xs: 0 } }}>
                <Typography

                  fontWeight={600}
                  sx={{ mb: 2, fontSize: { xs: "20px", md: "22px" }, color: "black" ,fontFamily:Nunito.style.fontFamily}}
                >
                  Discover the benefits of
                  <br />
                  wearing AI glasses at work
                </Typography>

                <Typography

                  sx={{
                    mb: 4,
                    maxWidth: 320,
    
                    opacity: 0.8,
                    fontSize: { xs: "13px", md: "16px" },
                    color: Colors.PARA_COLOR,
                    fontFamily:Nunito.style.fontFamily
                  }}
                >
                  Lorem ipsum dolor sit amet consectetur vel pharetra nulla a
                  varius ac cras et est nec elementum ut facilisi tortor mi duis non.
                </Typography>


              </Box>

              <Box sx={{
                display: "flex",
                flexDirection: { md: "column", xs: "row" }, justifyContent: { xs: "flex-start" }, alignItems: { xs: "flex-start" }, pt: { xs: 0, md: 22 },
                gap: 2
              }} >


                <Button
                  variant="outlined"
                  size={isMdUp ? "large" : "small"}
                  sx={{ backgroundColor: "white", color: "black", borderRadius: "20px", borderColor: "black", fontWeight: "bold" ,textTransform:"capitalize",fontFamily:Nunito.style.fontFamily}}
                >
                  News
                </Button>
                <Button
                  variant="outlined"
                  size={isMdUp ? "large" : "small"}
                  sx={{ backgroundColor: "white", color: "black", borderRadius: "20px", borderColor: "black", fontWeight: "bold",textTransform:"capitalize",fontFamily:Nunito.style.fontFamily }}
                >
                  Oct 28,2025
                </Button>
              </Box>
            </Box>

    

    {/* EMAIL (ab sahi jagah) */}
    {pathname !== "/" && (
      <Box
        sx={{
          order: { xs: 2, md: 2 },
          width: "100%",
          py: { xs: 4, md: 3 },
          px: { xs: 1, md: 0 }
        }}
      >
       <Box sx={{
                        width: "100%",
                       
                        py: { xs: 4, md: 3}, px: { xs: 1, md:0 }
                    }}>
                      
                            <Box
                                sx={{
            
                                    height: { xs: 550, md: 420 },
                                    backgroundColor:Colors.BLACK,
                                    borderRadius: "30px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "white",
                                  
                                }}
                            >
            
                                <Box sx={{ px: 3 }}>
                                    <Typography
                                        variant="h3"
                                        fontWeight={600}
                                        sx={{ mb: 2, fontSize: { xs: "28px", md: "48px" },fontFamily:Nunito.style.fontFamily }}
                                    >
                                        Get weekly news
                                        <br />
                                        straight to your inbox
                                    </Typography>
            
                                    <Typography
            
                                        sx={{
                                            color: Colors.WHITE,
                                            mb: 4,
                                            maxWidth: 600,
                                        
                                            opacity: 0.8,
                                            fontSize: { xs: "14px", md: "16px" },
                                            fontFamily:Nunito.style.fontFamily
                                        }}
                                    >
                                        Lorem ipsum dolor sit amet consectetur vel pharetra nulla a varius ac cras et est nec elementum ut facilisi tortor mi duis non.
                                    </Typography>
            
                                    <Box
                                        sx={{
                                            width: "100%",
                                            maxWidth: 450,
                                            display: "flex",
                                            alignItems: "center",
                                            backgroundColor: "black",
                                            borderRadius: "50px",
                                            border: "1px solid #333",
                                            p: "6px",
                                        }}
                                    >
                                        <TextField
                                            placeholder="Enter your email"
                                            variant="standard"
                                            fullWidth
                                            InputProps={{
                                                disableUnderline: true,
                                                sx: {
                                                    color: "white",
                                                    px: 3,
                                                },
                                            }}
                                            sx={{
                                                input: {
                                                    color: "white",
                                                    fontFamily:Nunito.style.fontFamily
                                                },
                                            }}
                                        />
            
                                        <Button
                                            variant="contained"
                                            sx={{
                                                backgroundColor: "#e6e6e6",
                                                color: "black",
                                                borderRadius: "40px",
                                                px: 4,
                                                py: 1.2,
                                                fontWeight: 600,
                                                textTransform: "none",
                                                "&:hover": {
                                                    backgroundColor: "#d9d9d9",
                                                },
                                                fontFamily:Nunito.style.fontFamily
                                            }}
                                        >
                                            Subscribe
                                        </Button>
                                    </Box>
                                </Box>
                            </Box>
            
                    </Box>:
                    <Box>
                      </Box>
      </Box>
    )}

  </Box>

  {/* RIGHT SIDE */}
  <Box
    sx={{
      width: { xs: "100%", md: "40%" },
      order: { xs: 3, md: 2 }
      
    }}
  >
    {pathname === "/" ?
            <Box
              sx={{
                width: { xs: "100%", md: "85%" },
                display: "flex",
                alignItems: "flex-start",
                flexDirection: "column",
                mx: { xs: 0, md: 3 },

              }}
            >
              {news.map((item, i) => {
                const isOtherHovered =
                  hoveredIndex !== null && hoveredIndex !== i;
                return (
                  <Box
                    key={i}
                    sx={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexDirection: "column",
                      px: 4,
                      gap: 1,
                      borderBottom: "1px solid lightgrey",
                      transform: isOtherHovered ? "scale(1)" : "scale(1.05)",
                      filter: isOtherHovered ? "blur(4px)" : "blur(0px)",

                      transition: "transform 0.4s ease, filter 0.4s ease",
                    }}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <Typography
                      sx={{
                        maxWidth: { md: 310 },
                        color: "black",
                        fontSize: { xs: "17px", md: "21px" },
                        fontWeight: "500",
                        pt: 2,
                        fontFamily:Nunito.style.fontFamily
                      }}
                    >
                      {item.para}
                    </Typography>

                    <Box sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2, pb: 3
                    }} >


                      <Button
                        variant="outlined"
                        size={isMdUp ? "medium" : "small"}
                        sx={{ backgroundColor: "white", color: "black", borderRadius: "20px", borderColor: "black", fontWeight: "bold",textTransform:"capitalize",fontFamily:Nunito.style.fontFamily }}
                      >
                        {item.button1}
                      </Button>
                      <Button
                        variant="outlined"
                        size={isMdUp ? "medium" : "small"}
                        sx={{ backgroundColor: "white", color: "black", borderRadius: "20px", borderColor: "black", fontWeight: "bold" ,textTransform:"capitalize",fontFamily:Nunito.style.fontFamily}}
                      >
                        {item.button2}
                      </Button>
                    </Box>




                  </Box>
                );
              })}
            </Box> :
            <Box
              sx={{
                width: { xs: "100%", md: "85%" },
                display: "flex",
                alignItems: "flex-start",
                flexDirection: "column",
                mx: { xs: 0, md: 3 },

                gap: 5
              }}
            >
              {filterdNews.map((item, i) => {
                const isOtherHovered =
                  hoveredIndex !== null && hoveredIndex !== i;
                return (
                  <Box
                    key={i}
                    sx={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexDirection: "column",
                      px: 4,
                      gap: 1,

                      transform: isOtherHovered ? "scale(1)" : "scale(1.05)",
                      filter: isOtherHovered ? "blur(4px)" : "blur(0px)",
                      backgroundColor: Colors.BACKGROUND_COLOR,
                      borderRadius: "20px",
                      transition: "transform 0.4s ease, filter 0.4s ease",
                    }}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <Box sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 2, pb: 3, pt: 4
                    }} >


                      <Button
                        variant="outlined"
                        size={isMdUp ? "large" : "small"}
                        sx={{ backgroundColor: "white", color: "black", borderRadius: "20px", borderColor: "black", fontWeight: "bold" ,textTransform:"capitalize",fontFamily:Nunito.style.fontFamily}}
                      >
                        {item.button1}
                      </Button>
                      <Button
                        variant="outlined"
                        size={isMdUp ? "large" : "small"}
                        sx={{ backgroundColor: "white", color: "black", borderRadius: "20px", borderColor: "black", fontWeight: "bold" ,textTransform:"capitalize",fontFamily:Nunito.style.fontFamily}}
                      >
                        {item.button2}
                      </Button>
                    </Box>
                    <Typography
                      sx={{
                        maxWidth: { md: 210 },
                        color: "black",
                        fontSize: { xs: "17px", md: "18px" },
                        fontWeight: "600",
                        pt: 3,fontFamily:Nunito.style.fontFamily
                      }}
                    >
                      {item.para}
                    </Typography>
                    <Typography
                      sx={{
                        maxWidth: { md: 220 },
                        color: Colors.PARA_COLOR,
                        fontSize: { xs: "16px", md: "16px" },
                        pb: 3,fontFamily:Nunito.style.fontFamily
                      }}
                    >
                      {item.para1}
                    </Typography>
                    <IconButton
                      sx={{
                        position: "absolute",
                        top: { md: "75%", xs: "84%" },
                        left: { md: "78%", xs: "80%" },
                        backgroundColor: "rgba(255, 255, 255, 0.6)",
                        color: "black",

                        width: { md: 50, xs: 30 },
                        height: { md: 50, xs: 30 },
                        borderRadius: "50%",
                      }}
                    >
                      <ArrowForward sx={{ fontSize: 18 }} />
                    </IconButton>




                  </Box>
                );
              })}
              <Box sx={{width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexDirection: "column",
                      px: 4,
                      gap: 1,
                      pt:4,
                      backgroundColor: Colors.BACKGROUND_COLOR,
                      borderRadius: "20px",
                     
                    }}>

                <Typography sx={{color: "black",
                        fontSize: { xs: "17px", md: "20px" },
                        fontWeight: "600",fontFamily:Nunito.style.fontFamily}}>Article categories</Typography>
                   <Box sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2, pb: 3, pt: 4
                    }} >
 {newsButton.map((item, index) => {
                const OtherHovered =
                  categoryHoveredIndex !== null && categoryHoveredIndex !== index;
                return (

                  <Box
  key={index}
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between", 
    backgroundColor: "white",
    color: "black",
    borderRadius: "10px",
    fontWeight: "bold",
    transform: OtherHovered ? "scale(1)" : "scale(1.05)",
    filter: OtherHovered ? "blur(4px)" : "blur(0px)",
    transition: "transform 0.4s ease, filter 0.4s ease",
    py: 2,
    px: 2
  }}
  onMouseEnter={() => setCategoryHoveredIndex(index)}
  onMouseLeave={() => setCategoryHoveredIndex(null)}
>
  
  {/* Left side content */}
  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
    <Typography>{item.icon}</Typography>
    <Typography sx={{ fontWeight: "600" ,fontFamily:Nunito.style.fontFamily}}>{item.para}</Typography>
  </Box>

  
  <Typography sx={{pl:{md:22,xs:8},fontFamily:Nunito.style.fontFamily}}>{item.icon1}</Typography>

</Box>
                );
              })}
                    </Box>
              </Box>
            </Box>
          }
        </Box>
  </Box>
   {pathname === "/" ?
          <Box sx={{ width: "100%", display: "flex", alignItems: { xs: "center", sm: "center" }, justifyContent: "center", mb: 4, flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2, sm: 0 }, py: 2 }}>
            <Button
              variant="outlined"
              size={isMdUp ? "large" : "small"}
              sx={{ backgroundColor: "black", color: "white", borderRadius: "20px", border: "none", alignItems: { xs: "center", sm: "auto" } ,fontFamily:Nunito.style.fontFamily,textTransform:"capitalize"}}
            >
              Browse all articles
            </Button>
          </Box> :
          <Box></Box>
        }
  </Container>
</Box>

  )
}

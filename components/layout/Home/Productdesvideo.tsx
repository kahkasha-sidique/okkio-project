
import { Colors } from '@/utils/enum'
import { Nunito } from '@/utils/font'
import { PlayArrowOutlined, PlayCircleOutline } from '@mui/icons-material'
import { Box, Button, Container, IconButton, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'

export default function Productdesvideo() {
  return (
    <Box  sx={{
       
        width: "100%",
        minHeight: { xs: "120vh", md: "95vh", lg: "85vh" },
        py: { xs: 4, md: 8}, 
        px:{xs:2,md:0}
      }}>
        <Container maxWidth="lg" disableGutters>
  <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "flex-start",
        flexDirection: { xs: "column-reverse", md: "row" },
        justifyContent: "space-between",
        gap: { xs: 4, md: 0 },
        background:Colors.BACKGROUND_COLOR,border:"2px solid #f9f9f9",borderRadius:4
      }}
    >
    
     <Box
            sx={{
              width: { xs: "100%", md: "60%" },
              height: { xs: 220, md: 580 },
              position: "relative",
              borderRadius: "16px",
             
            }}
          >
            <Image
              src="/images/home/productdesvideo/des-image.jpg"
              alt="slikker"
              fill
              style={{ objectFit: "cover" }}
            />
             <IconButton
              sx={{
                position: "absolute",
                top: {md:16,xs:"40%"},
                left: {md:16,xs:"40%"},
                backgroundColor: "rgba(0,0,0,0.6)",
                color: "white",
                "&:hover": {
                  backgroundColor: "rgba(0,0,0,0.8)",
                },
                width: 60,
                height: 60,
                borderRadius: "50%",
              }}
            >
              <PlayCircleOutline sx={{ fontSize: 35 }} />
            </IconButton>
          </Box>
      <Box
        sx={{
          width: { xs: "100%", md: "40%" },
          display: "flex",
          alignItems: "flex-start",
          flexDirection: "column",
          
          mt: { xs: 4, md: 10},
        }}
      >
    
            <Box
            
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexDirection:"column",
                 px:4
              }}
               
            >
              <Typography
                sx={{
                    
                  color: "black",
                  fontSize: { xs: "25px", md: "50px" },
                 fontWeight:"bold",
                 fontFamily:Nunito.style.fontFamily
                }}
              >
               Redefining sight with intelligence
              </Typography>
           
  <Typography
    sx={{
      fontSize:{md:"15px",xs:"15px"},
      color: Colors.PARA_COLOR,
    fontFamily:Nunito.style.fontFamily
    }}
  >
    Lorem ipsum dolor sit amet consectetur commodo sit facilisi porta adipiscing neque lectus donec nisl.
  </Typography>
<Box
  sx={{
    my:3,
    color: Colors.PARA_COLOR,
    fontSize: { md: "15px", xs: "10px" },
     width: "100%", 
    "& .item": {
      mb: 1.5,
       width: "100%",
      pb: 1,
      borderBottom: "1px solid grey"
    }
  }}
>
  <Typography className="item" sx={{fontFamily:Nunito.style.fontFamily}}>Voice-activated commands</Typography>
  <Typography className="item" sx={{fontFamily:Nunito.style.fontFamily}}>Facial recognition alerts</Typography>
  <Typography className="item" sx={{fontFamily:Nunito.style.fontFamily}}>Integrated AR navigation</Typography>
</Box>

           <Button
      variant="outlined"
      size='large'
      sx={{ backgroundColor: "black", color: "white", borderRadius: "20px" ,border:"none",  alignItems: { xs: "center", sm: "auto" },fontFamily:Nunito.style.fontFamily,textTransform:"capitalize"}}
    >
      Reserve now
    </Button>
            
            </Box>
   
      </Box>

  
    
    </Box>
        </Container>
    </Box>
  )
}

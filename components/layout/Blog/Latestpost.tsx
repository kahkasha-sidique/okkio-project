"use client";

import { Colors} from '@/utils/enum';
import { Nunito } from '@/utils/font';
import { FiberManualRecord } from '@mui/icons-material';
import { Box, Button, ButtonGroup, Card, CardActionArea, CardContent, CardMedia, Container, Typography } from '@mui/material'
import React, { useState } from 'react'

export default function Latestpost() {

    const[mode,setMode]=useState<"next" | "previous">("next")

    const carddata = [
        {
            image: "latest-post-image (1).png",
            para: " Discover the benefits of wearing AI glasses at work",
            buttonName: "News",
            name: "John Carter",
            date: "Oct 28,2025"
        },
        {
            image: "latest-post-image (6).png",
            para: " Merging style and intelligence in everyday smart eyewear",
            buttonName: "Articles",
            name: "John Carter",
            date: "Oct 28,2025"
        }, {
            image: "latest-post-image (5).png",
            para: " Exploring AR navigation with Lumen glasses in daily life",
            buttonName: "Resources",
            name: "Lilly Woods",
            date: "Oct 28,2025"
        }, {
            image: "latest-post-image (4).png",
            para: " How the Lumen app enhances Your AI glasses workflow",
            buttonName: "News",
            name: "Sophie Moore",
            date: "Oct 28,2025"
        }, {
            image: "latest-post-image (3).png",
            para: " Lumen opens new factory in Texas to produce 100K+",
            buttonName: "Articles",
            name: "Sophie Moore",
            date: "Oct 28,2025"
        }, {
            image: "latest-post-image (2).png",
            para: " Lumen is now available on your wrist, watchOS app is out!",
            buttonName: "Resources",
            name: "Sophie Moore",
            date: "Oct 28,2025"
        },

    ];

  const clickMode = () => {
  setMode((prev) => (prev === "next" ? "previous" : "next"));
};
    return (
        <Box sx={{

            width: "100%",
            minHeight: { xs: "150vh", md: "95vh", lg: "85vh" },
            py: { xs: 4, md: 4 },
            px: { xs: 2, md: 0 }
        }}>
            <Container maxWidth="lg" disableGutters sx={{ width: "100%", display: "flex", alignItems: "center", flexDirection: "column" }}>
                <Box sx={{ width: "100%", display: "flex", alignItems: { xs: "center", sm: "center" }, justifyContent: "space-between", mb: 4, flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2, sm: 0 } }}>
                    <Typography sx={{ color: "black", fontWeight: "bold", fontSize: { xs: "28px", md: "50px" } , fontFamily:Nunito.style.fontFamily}}>
                        Latest Posts
                    </Typography>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>


                        <ButtonGroup
                            sx={{
                                borderRadius: "30px",
                               padding:"25px",
                                "& .MuiButton-root": {
                                    border: "1px solid lightgrey",
                                    borderRadius: "30px",
                                    py:"7px",
                                    px:"20px",
                                    color:"lightgray",
                                    fontWeight:"bold"
                                },
                              "& .MuiButton-root:first-of-type": {
      border: "1px solid black",
      color: "black",
       fontFamily:Nunito.style.fontFamily,
       
    }
                                
                            }}
                        >
                            <Button size='small' >All</Button>
                            <Button size='small'>Articles</Button>
                            <Button size='small'>News</Button>
                            <Button size='small'>Resources</Button>
                        </ButtonGroup>
                    </Box>
                </Box>
                <Box sx={{
                    width: "100%",  display: "grid",
    gridTemplateColumns: {
      xs: "1fr",          
      sm: "1fr 1fr",     
      md: "1fr 1fr 1fr"   
    },
    gap: 1, flexDirection: { xs: "column", sm: "row" },
                }} >
                    {carddata.map((item, i) => (
                        <Box key={i} sx={{ width: "100%" }}>

                            <Card sx={{ maxWidth: "90%", maxHeight: "auto", boxShadow: "none" }}>
                               
                                    <CardMedia
                                        component="img"

                                        image={`/images/blog/${item.image}`}

                                        sx={{ borderRadius: 8, height: { md: 415, xs: 330 }, width: "100%" }}
                                    />



                                    <CardContent>

                                        <Typography variant="body2" sx={{ color: Colors.BLACK,fontSize:"20px" ,fontWeight:400, fontFamily:Nunito.style.fontFamily}}>
                                            {item.para}
                                        </Typography>
                                        <Box sx={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                                             <Button
                                           variant="outlined"
                                           size='medium'
                                           sx={{ backgroundColor: "white", color: "black", borderRadius: "20px" ,borderColor:"black",  alignItems: { xs: "center", sm: "auto" },textTransform:"capitalize", fontFamily:Nunito.style.fontFamily}}
                                         >
                                           {item.buttonName}
                                         </Button>
                                         <Typography sx={{ fontFamily:Nunito.style.fontFamily}}>{item.name}</Typography>
                                         <FiberManualRecord sx={{fontSize:"9px",color:Colors.HEADING_COLOR}}/>
                                         <Typography sx={{ fontFamily:Nunito.style.fontFamily}}>{item.date}</Typography>
                                        </Box>
                                    </CardContent>
                             
                            </Card>

                        </Box>
                        
                    ))}
                         
                </Box>
                   <Button
                      onClick={clickMode}
                        variant="outlined"
                        size='large'
                        sx={{ backgroundColor: "black", color: "white", borderRadius: "20px" ,border:"none",  alignItems: { xs: "center", sm: "auto" }, fontFamily:Nunito.style.fontFamily,textTransform:"capitalize"}}
                      >
                        {mode==="next"?"next":"previous"}
                      </Button>
            </Container>
        </Box>
    )
}

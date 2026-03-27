"use client"


import { Nunito } from '@/utils/font';
import { Box, Container, Divider, Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react';
import CountUp from 'react-countup';


export default function Count() {

        const stats = [
    {
      end: 18,
      start:9,
      suffix: " labs",
      description: "Advancing AI and optics worldwide",
    },
    {
      end: 1,
      start:1,
      suffix: "M+ units",
      description: "Shipped across 42 countries",
    },
    {
      end: 250,
      start:123,
      suffix: "+ patents",
      description: "In AI vision and wearable tech",
    },
  ];

  const[data,setData]=useState(stats.map(num=>num.start))
 
  useEffect(()=>{
  
    const interval=setInterval(()=>{
      setData(prev=>
       prev.map((value,index)=>{
        if(value<stats[index].end){
         return value+1
        }
        return value
       })
      )
    },50)
  return()=>clearInterval(interval)
  },[])

  

    return (
        <Box sx={{
            width: "100%",
            minHeight: { xs: "80vh", md: "70vh", lg: "60vh" },
            py: { xs: 4, md: 4 },
            px: { xs: 2, md: 0 }
        }}>
            <Container maxWidth="lg" disableGutters>
                <Box>
                    <Typography sx={{ fontSize: {md:"35px",xs:"23px"}, pb: 5, fontWeight: "bold" , fontFamily:Nunito.style.fontFamily}}>
                        Our multidisciplinary approach blends advanced AI, intuitive design, and
                        seamless hardware integration to deliver smart glasses that enhance how people see,
                        connect, and interact with the world.
                    </Typography>
                </Box>
                <Divider />
          <Grid container spacing={4}  sx={{ pt: 5 ,flexDirection:{md:"row",xs:"column"},justifyContent:"center",alignItems:"center"}} >
            {stats.map((stat, i) => (
          <Grid key={i} size={4}>
         <Typography sx={{fontSize:{md:"45px",xs:"30px"}, fontFamily:Nunito.style.fontFamily}} fontWeight="bold" gutterBottom > 
                        {/* <CountUp start={stat.start} end={stat.end} duration={2}   /> */}
                        {data[i]}
                         {stat.suffix} </Typography> <Typography  color="text.secondary" 
                         sx={{ maxWidth: 300  ,mx:"auto"  , fontFamily:Nunito.style.fontFamily}} >
                             {stat.description} </Typography>

          </Grid>
          ))} 
          </Grid>
            </Container>
        </Box>
    )
}

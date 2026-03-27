"use client";

import { Colors } from "@/utils/enum";
import { Nunito } from "@/utils/font";
import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import CountUp from "react-countup";

export default function Experience() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: { xs: "80vh", md: "80vh", lg: "70vh" },
        py: { xs: 5, md: 9 },
        px: { xs: 1, md: 0 },
      }}
    >
      <Container maxWidth="lg" disableGutters>
        <Box
          sx={{
            height: { xs: 550, md: 500 },
            borderRadius: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "white",
            backgroundImage: `url('/images/home/experience/experience.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Box sx={{ px: 3 }}>
            {/* TITLE */}
            <Typography
              variant="h3"
              fontWeight={700}
              sx={{
                mb: 2,
                fontSize: { xs: "28px", md: "48px" },
                fontFamily: Nunito.style.fontFamily,
              }}
            >
              Experience the future,
              <br />
              one glance at a time
            </Typography>

            {/* DESCRIPTION */}
            <Typography
              sx={{
                color: Colors.WHITE,
                mb: 4,
                maxWidth: 600,
                mx: "auto",
                opacity: 0.8,
                fontSize: { xs: "14px", md: "16px" },
                fontFamily: Nunito.style.fontFamily,
              }}
            >
              Discover the next generation of smart eyewear designed
              to blend technology with everyday style. Join thousands
              who are already experiencing Okkio.
            </Typography>

            {/* COUNTERS */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: { xs: 4, md: 8 },
                mb: 4,
                flexWrap: "wrap",
              }}
            >
              {/* USERS COUNTER */}
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "30px", md: "42px" },
                    fontWeight: 700,
                    fontFamily: Nunito.style.fontFamily,
                  }}
                >
                  +<CountUp end={1000} duration={10} separator="," />
                </Typography>

                <Typography
                  sx={{
                    fontSize: "16px",
                    opacity: 0.8,
                    fontFamily: Nunito.style.fontFamily,
                  }}
                >
                  People Experienced
                </Typography>
              </Box>

              {/* RATING COUNTER */}
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "30px", md: "42px" },
                    fontWeight: 700,
                    fontFamily: Nunito.style.fontFamily,
                  }}
                >
                  +<CountUp end={250}  duration={10} />
                </Typography>

                <Typography
                  sx={{
                    fontSize: "16px",
                    opacity: 0.8,
                    fontFamily: Nunito.style.fontFamily,
                  }}
                >
                  Frames Available
                </Typography>
              </Box>
            </Box>

            {/* BUTTON */}
            <Button
              variant="outlined"
              size="large"
              sx={{
                backgroundColor: "white",
                color: "black",
                borderRadius: "20px",
                border: "none",
                fontFamily: Nunito.style.fontFamily,
                textTransform: "capitalize",
                px: 4,
                "&:hover": {
                  backgroundColor: "#f1f1f1",
                },
              }}
            >
              Reserve Now
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
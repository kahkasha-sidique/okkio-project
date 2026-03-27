"use client";

import { Colors,} from "@/utils/enum";
import { Nunito } from "@/utils/font";
import { Box, Button, Container, Typography } from "@mui/material";
import React, { useState } from "react";

export default function Faq() {
  const notification = [
    "What features do Lumen glasses offer?",
    "How long does the battery last?",
    "Are they compatible with my smartphone or device?",
    "How do I clean and maintain my Lumen glasses?",
  ];

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: { xs: "90vh", md: "90vh", lg: "80vh" },
        py: { xs: 5, md: 9 },
        px: { xs: 2, md: 0 },
      }}
    >
      <Container
        disableGutters
        maxWidth="lg"
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            mb: 2,
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 2, sm: 0 },
          }}
        >
          <Typography
            sx={{
              color: "black",
              fontWeight: "bold",
              fontSize: { xs: "28px", md: "50px" },
              fontFamily:Nunito.style.fontFamily
            }}
          >
            FAQs
          </Typography>

          <Button
            variant="outlined"
            size="large"
            sx={{
              backgroundColor: "black",
              color: "white",
              borderRadius: "20px",
              border: "none",
              alignSelf: { xs: "flex-start", sm: "auto" },
               fontFamily:Nunito.style.fontFamily,
               textTransform:"capitalize"
            }}
          >
            Reserve now
          </Button>
        </Box>

        {/* FAQ LIST */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            mt: { xs: 3, md: 5 },
          }}
        >
          {notification.map((noti, i) => (
            <Box
              key={i}
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column", // ✅ main fix
                borderBottom:
                  i !== notification.length - 1
                    ? "1px solid grey"
                    : "none",
                pb: 4,
              }}
            >
              {/* QUESTION ROW */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    color: Colors.HEADING_COLOR,
                    fontSize: { xs: "16px", md: "20px" },
                     fontFamily:Nunito.style.fontFamily,
                     fontWeight:600
                  }}
                >
                  {noti}
                </Typography>

                <Box
                  sx={{
                    color: Colors.HEADING_COLOR,
                    fontWeight: "bold",
                    fontSize: { xs: "20px", md: "24px" },
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setExpandedIndex(expandedIndex === i ? null : i)
                  }
                >
                  {expandedIndex === i ? "−" : "+"}
                </Box>
              </Box>

              {/* ANSWER */}
              {expandedIndex === i && (
                <Typography
                  sx={{
                    mt: 2,
                    fontSize: { md: "16px", xs: "12px" },
                    color: Colors.PARA_COLOR,
                    width: { xs: "100%", md: "80%" },
                    transition: "all 0.3s ease",
                     fontFamily:Nunito.style.fontFamily
                  }}
                >
                  Lorem ipsum dolor sit amet consectetur nunc odio lectus id
                  iaculis suspendisse eget congue tortor et et amet dignissim ut
                  nisl et nibh mauris quam a aenean erat sit leo lacus nulla in
                  velit odio eget.
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
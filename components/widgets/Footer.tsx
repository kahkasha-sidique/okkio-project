"use client";
import {
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import { Call, Email, Facebook, Instagram, LinkedIn, LocationPin } from "@mui/icons-material";
import XIcon from "@mui/icons-material/X";
import { Nunito } from "@/utils/font";

const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

const phoneNumber = "+141469570234";
const whatsappLink = `https://wa.me/${phoneNumber}`;
const telLink = `tel:${phoneNumber}`;
const mailLink = `mailto:info@gadget.com`;

export default function Footer() {
  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#000",
        color: "white",
        px: { xs: 3, md: 19 },
        py: { xs: 4, md: 10},
      }}
    >
      <Grid container spacing={8}>

        {/*LOGO+ EMAIL SUBSCRIBE BOX*/}
        <Grid size={{ xs: 12, md: 3 }}>
          <Box>
            <Box
              component="img"
              src="/images/icon/logo.png"
              sx={{ width: 220, mb: 2 }}
            />

           
            <Box
            sx={{
              border: "1px solid #333",
              borderRadius: 50,
              p: 1,
              display: "flex",
              gap: 1,
              mt: 3,
              
            }}
          >
            <TextField
              placeholder="Enter your email"
              variant="standard"
              fullWidth
              InputProps={{
                disableUnderline: true,
                sx: { color: "white", px: 1 },
              }}
            />

            <Button
              sx={{
                bgcolor: "white",
                color: "black",
                borderRadius: 50,
                px: 3,
                fontWeight: 400,
                "&:hover": { bgcolor: "#e5e5e5" },
                textTransform:"capitalize"
              }}
            >
              Subscribe
            </Button>
          </Box>
          </Box>
        </Grid>

        {/* MAIN PAGES */}
        <Grid size={{ xs: 12, md: 3 }}>
  <Typography fontWeight={700} mb={2} sx={{fontFamily:Nunito.style.fontFamily,fontSize:"22px"}}>
    Main Pages
  </Typography>

  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      flexWrap: "wrap",
      height: 180, 
    }}
  >
    {[
      "Preview",
      "Home V1",
      "Home V2",
      "Home V3",
      "About",
      "Blog V1",
      "Blog V2",
      "Blog V3",
      "Blog post",
    ].map((item) => (
      <Typography key={item} sx={{ opacity: 0.8, mb: 1, width: "50%" ,fontFamily:Nunito.style.fontFamily}}>
        {item}
      </Typography>
    ))}
  </Box>
</Grid>


        {/* UTILITY */}
                   <Grid size={{ xs: 12, md: 3 }}>
  <Typography fontWeight={700} mb={2} sx={{fontFamily:Nunito.style.fontFamily,fontSize:"22px"}}>
    Utility Pages
  </Typography>

  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      flexWrap: "wrap",
      height: 180, 
    }}
  >
    {[
     "Start here",
              "Style guide",
              "404 not found",
              "Password protected",
              "Licenses",
              "Changelog",
    ].map((item) => (
      <Typography key={item} sx={{ opacity: 0.8, mb: 1, width: "50%" ,fontFamily:Nunito.style.fontFamily}}>
        {item}
      </Typography>
    ))}
  </Box>
</Grid>
        {/* CONTACT */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Typography
            fontWeight={700}
            mb={2}
            sx={{ fontFamily: Nunito.style.fontFamily, fontSize: "22px" }}
          >
            Contact Us
          </Typography>

          {/* EMAIL */}
           <Typography sx={{ opacity: 0.8, fontFamily: Nunito.style.fontFamily }}>
    <a
      href={isMobile ? mailLink : "#"}
      onClick={(e) => {
        if (!isMobile) {
          e.preventDefault();
         
        }
      }}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Email sx={{ mr: 1 }} />
      info@gadget.com
    </a>
  </Typography>

          {/* PHONE */}
        <Typography
    sx={{ opacity: 0.8, mt: 1, fontFamily: Nunito.style.fontFamily }}
  >
    <a
      href={isMobile ? telLink : whatsappLink}
      target={!isMobile ? "_blank" : "_self"}
      rel="noopener noreferrer"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Call sx={{ mr: 1 }} />
      (414) 695 - 70234
    </a>
  </Typography>

<Typography sx={{ opacity: 0.8, fontFamily: Nunito.style.fontFamily,mt:1 }}>
  <a
    href="https://maps.google.com/?q=123+Main+Street+New+York+NY+10001"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: "none", color: "inherit" }}
  >
    <LocationPin sx={{ mr: 1 }} />
    123 Main Street,
    <br />
    <span style={{ paddingLeft: "26px" }}>
      New York, NY 10001
    </span>
  </a>
</Typography>

          {/* ICON BOX */}
       
           <Box sx={{ display: "flex",pl:3 }}>
              <IconButton sx={{ color: "white" }}>
                <a
                  href="https://www.facebook.com/yourpage"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit" }}
                >
                  <Facebook />
                </a>
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <a
                  href="https://x.com/HouseOfOkkio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit" }}
                >
                  <XIcon />
                </a>
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <a
                  href="https://www.instagram.com/houseofokkioindia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit" }}
                >
                  <Instagram />
                </a>
              </IconButton>

              <IconButton sx={{ color: "white" }}>
                <a
                  href="https://www.linkedin.com/in/yourprofile/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit" }}
                >
                  <LinkedIn />
                </a>
              </IconButton>
              
            </Box>
        </Grid>
      </Grid>

      {/* BOTTOM */}
      <Box mt={4} pt={2} borderTop="1px solid #333" textAlign="center">
        <Typography sx={{ opacity: 0.7, fontFamily: Nunito.style.fontFamily }}>
          © CopyRight. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}
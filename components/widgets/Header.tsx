"use client";

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';

import Button from '@mui/material/Button';

import MenuItem from '@mui/material/MenuItem';

import Image from "next/image";
import { Colors } from '@/utils/enum';
import Link from 'next/link';
import { ExpandMoreOutlined, KeyboardArrowDown } from '@mui/icons-material';
import { Popover } from '@mui/material';
import { Nunito } from '@/utils/font';




const pages = [
  { label: "Home", url: "/" },
  { label: "About", url: "/about" },
  { label: "Blog", url: "/blog" },
  {label :"Pages",url:"/Pages"},
  { label: "Products", url: "/product" },
];






function Header() {

const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
  if (timeoutRef.current) clearTimeout(timeoutRef.current);
  setAnchorEl(event.currentTarget);
};

const handleClose = () => {
  timeoutRef.current = setTimeout(() => {
    setAnchorEl(null);
  }, 100); 
};

const open = Boolean(anchorEl);





  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);


  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
 

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

 

  const [mobileOpen, setMobileOpen] = React.useState(false);

const handleMobileDropdown = () => {
  setMobileOpen((prev) => !prev);
};


  return (
    <AppBar position="static" sx={{backgroundColor:Colors.WHITE,px:{xs:2,lg:16},boxShadow:"none"
    }}>
      <Container maxWidth="xl" sx={{ minHeight: 80 ,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Toolbar disableGutters sx={{ width: '100%' }}>
          {/* DESKTOP LOGO */}
         <Box sx={{ display: { xs: "none", md: "flex" }, mr: 1 ,pr:5}}>
  <Image
    src="/images/icon/icon.png"
    alt="Logo"
    width={160}
    height={60} 
    style={{padding:10,paddingLeft:18}}
  />
</Box>
       
{/*mobile */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' },alignItems: "center",
              justifyContent: "space-between" } }>
             <Image
    src="/images/icon/icon.png"
    alt="Logo"
   width={150}
    height={60}
    style={{padding:10}}
  />
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon sx={{color:"black"}} />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
{pages.map((page, i) =>
  page.label === "Pages" ? (
    <Box key={i}>
      <MenuItem onClick={handleMobileDropdown}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Typography sx={{ color: "black",fontFamily:Nunito.style.fontFamily}}>
            {page.label}
          </Typography>

          <ExpandMoreOutlined
            sx={{
              color:Colors.BLACK,
              transition: "0.3s",
              transform: mobileOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </Box>
      </MenuItem>

      {/* Submenu */}
      {mobileOpen && (
        <Box sx={{ pl: 3, pb: 1 }}>
            <Box>
      <Typography fontWeight="bold" mb={2} sx={{fontFamily:Nunito.style.fontFamily}}>
        MAIN PAGES
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}} >Preview</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Home V1</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Home V2</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Home V3</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>About</Typography>
    </Box>
      {/* Column 2 */}
    <Box>
      <Typography fontWeight="bold" mb={2} sx={{fontFamily:Nunito.style.fontFamily}}>
        BLOG
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V1</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V2</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V3</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog post</Typography>
    </Box>

    {/* Column 3 */}
    <Box>
      <Typography fontWeight="bold" mb={2} sx={{fontFamily:Nunito.style.fontFamily}}>
        UTILITY PAGES
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Start here</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Style guide</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>404 not found</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Password protected</Typography>
    </Box>

        </Box>
      )}
    </Box>
  ) : (
    <MenuItem key={i} onClick={handleCloseNavMenu}>
      <Link
        href={page.url}
        style={{ textDecoration: "none", width: "100%" }}
      >
        <Typography sx={{ color: "black",fontFamily:Nunito.style.fontFamily }}>
          {page.label}
        </Typography>
      </Link>
    </MenuItem>
  )
)}


              <MenuItem >
  <Button
    variant="outlined"
    size="large"
    fullWidth
    sx={{ backgroundColor: "black", color: "white", borderRadius: "20px" ,border:"none",fontFamily:Nunito.style.fontFamily}}
  >
    Reserve now
  </Button>
</MenuItem>

            </Menu>
            
          </Box>
          
         <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
{pages.map((page, i) =>
  page.label === "Pages" ? (
   <Box
  key={i}
  onMouseEnter={handleOpen}
  onMouseLeave={handleClose}
  sx={{
    display: "flex",
    alignItems: "center",
    mx: 2,
    cursor: "pointer",
  }}
>

      <Typography sx={{ color: Colors.BLACK,fontFamily:Nunito.style.fontFamily }}>
        {page.label}
      </Typography>

      <KeyboardArrowDown
        sx={{
          color:Colors.BLACK,
          ml: 0.5,
          transition: "0.3s",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}
      />

      <Popover
  open={open}
  anchorEl={anchorEl}
  onClose={() => setAnchorEl(null)}
  disableRestoreFocus
  PaperProps={{
    onMouseEnter: () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    onMouseLeave: handleClose,
    sx: {
      mt: 2,
      borderRadius: "20px",
      p: 4,
      width: "800px",
      boxShadow:"none",
      border:"1px solid grey",
    },
  }}
  anchorOrigin={{
    vertical: "bottom",
    horizontal: "center",
  }}
  transformOrigin={{
    vertical: "top",
    horizontal: "center",
  }}
>

        <Box sx={{ display: "flex", gap: 6 }}>
           <Box>
      <Typography fontWeight="bold" mb={2} sx={{fontFamily:Nunito.style.fontFamily}}>
        MAIN PAGES
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily }}>Preview</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily }}>Home V1</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Home V2</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Home V3</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>About</Typography>
    </Box>

    {/* Column 2 */}
    <Box >
      <Typography fontWeight="bold" mb={5}>
      
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V1</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V2</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V3</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog post</Typography>
    </Box>

     <Box >
      <Typography fontWeight="bold" mb={5}>
      
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V1</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V2</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V3</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog post</Typography>
    </Box>

     <Box >
      <Typography fontWeight="bold" mb={5}>
      
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V1</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V2</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog V3</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Blog post</Typography>
    </Box>

    {/* Column 3 */}
    <Box>
      <Typography fontWeight="bold" mb={2} sx={{fontFamily:Nunito.style.fontFamily}}>
        UTILITY PAGES
      </Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Start here</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Style guide</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>404 not found</Typography>
      <Typography sx={{fontFamily:Nunito.style.fontFamily}}>Password protected</Typography>
    </Box>

        </Box>
      </Popover>
    </Box>
  ) : (
    <Link key={i} href={page.url} style={{ textDecoration: "none" }}>
      <Typography
        sx={{
          my: 2,
          mx: 2,
          color: Colors.BLACK,
          cursor: "pointer",
         fontFamily:Nunito.style.fontFamily
        }}
      >
        {page.label}
      </Typography>
    </Link>
  )
)}



</Box>

         <Box sx={{flexGrow: 0,display: { xs: 'none', md: 'flex' },pr:2 }}>
           <Button variant='outlined' size='large' sx={{backgroundColor:"black",color:"white",borderRadius:"20px",border:"none",fontFamily:Nunito.style.fontFamily,textTransform:"capitalize"}} >Reserve now</Button>
          </Box>
          
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default Header;

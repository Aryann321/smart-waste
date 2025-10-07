import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  Fade,
  Slide,
  Grow,
  Zoom,
  IconButton,
  useTheme,
  useMediaQuery,
  alpha,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from "@mui/material";
import {
  LocalShipping,
  AccountCircle,
  Business,
  Chat,
  Recycling,
  Delete,
  TrendingUp,
  Menu,
  Close,
  Home,
  Info,
  Help,
  ContactMail
} from "@mui/icons-material";

export default function Homepage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [loaded, setLoaded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const stats = [
    { number: "50K+", label: "Happy Citizens", icon: <AccountCircle /> },
    { number: "200+", label: "Active Drivers", icon: <LocalShipping /> },
    { number: "95%", label: "Efficiency Rate", icon: <TrendingUp /> }
  ];

  const loginButtons = [
    {
      text: "Citizen Login",
      icon: <AccountCircle />,
      color: "success",
      onClick: () =>  navigate("/Citizenpage")
    },
    {
      text: "Driver Login",
      icon: <LocalShipping />,
      color: "warning",
      onClick: () => navigate("/SmartWasteManagement")
    },
    {
      text: "Municipal Login",
      icon: <Business />,
      color: "primary",
      onClick: () => navigate("/municipal")
    }
  ];

  const navItems = [
    { name: "Home", icon: <Home /> },
    { name: "About", icon: <Info /> },
    { name: "Why", icon: <Help /> },
    { name: "How", icon: <Recycling /> },
    { name: "Contact", icon: <ContactMail /> }
  ];

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        position: "relative",
        overflow: "auto",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          overflow: "hidden"
        }}
      >
        {[1, 2, 3, 4, 5].map((item) => (
          <Box
            key={item}
            sx={{
              position: "absolute",
              borderRadius: "50%",
              background: alpha(theme.palette.common.white, 0.1),
              animation: `float ${6 + item}s ease-in-out infinite ${item * 1.5}s`,
              ...(item === 1 && { width: 200, height: 200, top: "10%", left: "5%" }),
              ...(item === 2 && { width: 150, height: 150, top: "60%", right: "10%" }),
              ...(item === 3 && { width: 100, height: 100, bottom: "20%", left: "20%" }),
              ...(item === 4 && { width: 180, height: 180, top: "20%", right: "20%" }),
              ...(item === 5 && { width: 120, height: 120, bottom: "10%", right: "15%" })
            }}
          />
        ))}
      </Box>

      {/* Navigation */}
      <Slide in={loaded} direction="down" timeout={800}>
        <AppBar
          position="static"
          sx={{
            backgroundColor: alpha(theme.palette.background.paper, 0.1),
            backdropFilter: "blur(10px)",
            boxShadow: "none",
            borderBottom: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
            flexShrink: 0
          }}
        >
          <Toolbar sx={{ minHeight: { xs: 60, md: 72 } }}>
            <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 700,
                  background: `linear-gradient(45deg, ${theme.palette.success.main}, ${theme.palette.warning.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" }
                }}
              >
                Smart Waste
              </Typography>
            </Box>

            {!isMobile ? (
              <Box sx={{ display: "flex", gap: 1 }}>
                {navItems.map((item) => (
                  <Button
                    key={item.name}
                    color="inherit"
                    startIcon={item.icon}
                    sx={{
                      position: "relative",
                      borderRadius: 2,
                      px: 2,
                      minWidth: 'auto',
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: 0,
                        left: "50%",
                        width: 0,
                        height: "2px",
                        background: theme.palette.common.white,
                        transition: "all 0.3s ease",
                        transform: "translateX(-50%)"
                      },
                      "&:hover::after": {
                        width: "80%"
                      }
                    }}
                  >
                    {item.name}
                  </Button>
                ))}
              </Box>
            ) : (
              <IconButton
                color="inherit"
                onClick={toggleDrawer(true)}
                sx={{
                  color: 'white'
                }}
              >
                <Menu />
              </IconButton>
            )}
          </Toolbar>
        </AppBar>
      </Slide>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          '& .MuiDrawer-paper': {
            background: alpha(theme.palette.background.paper, 0.95),
            backdropFilter: 'blur(20px)',
            width: 280
          }
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={toggleDrawer(false)}>
            <Close />
          </IconButton>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem 
              key={item.name} 
              component={Button}
              onClick={toggleDrawer(false)}
              sx={{
                color: theme.palette.text.primary,
                textAlign: 'left'
              }}
            >
              <ListItemIcon sx={{ color: theme.palette.primary.main }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.name} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Content - Takes remaining space */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", py: { xs: 2, md: 0 } }}>
        <Container 
          maxWidth="xl" 
          sx={{ 
            position: "relative", 
            zIndex: 1,
            height: "100%"
          }}
        >
          <Grid 
            container 
            spacing={isSmallMobile ? 2 : 4} 
            alignItems="center" 
            justifyContent="center"
            sx={{ 
              minHeight: { xs: "70vh", md: "80vh" },
              textAlign: { xs: "center", md: "left" }
            }}
          >
            {/* Left Content */}
            <Grid item xs={12} md={6} sx={{ display: "flex", flexDirection: "column", alignItems: { xs: "center", md: "flex-start" } }}>
              <Fade in={loaded} timeout={1000}>
                <Box sx={{ maxWidth: 600, width: "100%" }}>
                  <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                      fontWeight: 800,
                      color: "white",
                      mb: 3,
                      fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem", lg: "3.5rem" },
                      lineHeight: 1.1
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        color: theme.palette.success.main,
                        display: "block"
                      }}
                    >
                      SMART
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        color: theme.palette.warning.main,
                        display: "block"
                      }}
                    >
                      WASTE
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        color: theme.palette.primary.light,
                        display: "block"
                      }}
                    >
                      MANAGEMENT
                    </Box>
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      color: alpha(theme.palette.common.white, 0.9),
                      mb: 4,
                      lineHeight: 1.6,
                      fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.4rem" }
                    }}
                  >
                    Making City Clean and Green
                    <br />
                    <Box
                      component="span"
                      sx={{
                        color: theme.palette.success.main,
                        fontWeight: 600,
                        fontSize: { xs: "1.3rem", sm: "1.5rem", md: "1.7rem" }
                      }}
                    >
                      Reduce · Reuse · Recycle
                    </Box>
                  </Typography>

                  {/* Stats */}
                  <Grow in={loaded} timeout={1500}>
                    <Grid container spacing={isSmallMobile ? 1 : 2} sx={{ mb: 4, justifyContent: { xs: "center", md: "flex-start" } }}>
                      {stats.map((stat, index) => (
                        <Grid item xs={4} sm={3} md={4} key={stat.label}>
                          <Card
                            sx={{
                              background: alpha(theme.palette.common.white, 0.1),
                              backdropFilter: "blur(10px)",
                              border: `1px solid ${alpha(theme.palette.common.white, 0.2)}`,
                              textAlign: "center",
                              color: "white",
                              height: "100%",
                              transition: "transform 0.3s ease",
                              "&:hover": {
                                transform: "translateY(-4px)"
                              }
                            }}
                          >
                            <CardContent sx={{ p: isSmallMobile ? 1 : 2 }}>
                              <Box sx={{ color: theme.palette.warning.main, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>
                                {stat.icon}
                              </Box>
                              <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" } }}>
                                {stat.number}
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: { xs: "0.7rem", sm: "0.75rem", md: "0.8rem" } }}>
                                {stat.label}
                              </Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Grow>

                  {/* Login Buttons */}
                  <Box sx={{ 
                    display: "flex", 
                    flexDirection: "column", 
                    gap: 2, 
                    maxWidth: 400,
                    width: "100%",
                    mx: { xs: "auto", md: 0 }
                  }}>
                    {loginButtons.map((button, index) => (
                      <Zoom
                        key={button.text}
                        in={loaded}
                        timeout={1000 + index * 200}
                      >
                        <Button
                          variant="contained"
                          size="large"
                          startIcon={button.icon}
                          onClick={button.onClick}
                          color={button.color}
                          fullWidth
                          sx={{
                            py: { xs: 1.5, md: 2 },
                            borderRadius: 3,
                            fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
                            fontWeight: 600,
                            textTransform: "none",
                            boxShadow: `0 4px 15px ${alpha(theme.palette[button.color].main, 0.4)}`,
                            "&:hover": {
                              transform: "translateY(-3px)",
                              boxShadow: `0 8px 25px ${alpha(theme.palette[button.color].main, 0.6)}`
                            },
                            transition: "all 0.3s ease",
                            minHeight: { xs: 48, md: 56 }
                          }}
                        >
                          {button.text}
                        </Button>
                      </Zoom>
                    ))}
                  </Box>
                </Box>
              </Fade>
            </Grid>

            {/* Right Visual - Hidden on extra small screens */}
            {!isSmallMobile && (
              <Grid item xs={12} md={6}>
                <Fade in={loaded} timeout={1500}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      position: "relative",
                      height: { xs: 250, sm: 300, md: 400, lg: 500 },
                      width: "100%"
                    }}
                  >
                    {/* Recycling Animation */}
                    <Box
                      sx={{
                        animation: "rotate 4s linear infinite",
                        fontSize: { xs: "4rem", sm: "5rem", md: "6rem", lg: "8rem" },
                        color: theme.palette.success.main,
                        filter: `drop-shadow(0 0 20px ${alpha(theme.palette.success.main, 0.6)})`,
                        zIndex: 2
                      }}
                    >
                      <Recycling fontSize="inherit" />
                    </Box>

                    {/* Waste Bins */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: { xs: 20, sm: 30, md: 40 },
                        left: { xs: 10, sm: 20, md: 30 },
                        animation: "bounce 2s ease-in-out infinite",
                        fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                        zIndex: 1
                      }}
                    >
                      <Delete fontSize="inherit" />
                    </Box>

                    <Box
                      sx={{
                        position: "absolute",
                        bottom: { xs: 20, sm: 30, md: 40 },
                        right: { xs: 10, sm: 20, md: 30 },
                        animation: "bounce 2s ease-in-out infinite 1s",
                        fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                        zIndex: 1
                      }}
                    >
                      <Delete fontSize="inherit" />
                    </Box>

                    {/* Truck Animation */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: { xs: 25, sm: 35, md: 50 },
                        left: "50%",
                        animation: "moveTruck 6s ease-in-out infinite",
                        fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                        zIndex: 3
                      }}
                    >
                      <LocalShipping fontSize="inherit" />
                    </Box>
                  </Box>
                </Fade>
              </Grid>
            )}
          </Grid>
        </Container>
      </Box>

      {/* Floating Action Button */}
      <Zoom in={loaded} timeout={2000}>
        <IconButton
          sx={{
            position: "fixed",
            bottom: 16,
            right: 16,
            width: { xs: 50, md: 60 },
            height: { xs: 50, md: 60 },
            background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.success.dark})`,
            color: "white",
            animation: "pulse 2s infinite",
            "&:hover": {
              transform: "scale(1.1) rotate(15deg)",
              background: `linear-gradient(135deg, ${theme.palette.success.dark}, ${theme.palette.success.main})`
            },
            transition: "all 0.3s ease",
            zIndex: 1000
          }}
        >
          <Chat sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }} />
        </IconButton>
      </Zoom>

      {/* Global Styles */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }

          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }

          @keyframes moveTruck {
            0%, 100% { transform: translateX(-50%) translateX(-80px); opacity: 0; }
            10%, 90% { opacity: 1; }
            50% { transform: translateX(-50%) translateX(80px); }
          }

          @keyframes pulse {
            0% { box-shadow: 0 4px 20px rgba(74, 222, 128, 0.6); }
            50% { box-shadow: 0 4px 30px rgba(74, 222, 128, 0.9); }
            100% { box-shadow: 0 4px 20px rgba(74, 222, 128, 0.6); }
          }
        `}
      </style>
    </Box>
  );
}
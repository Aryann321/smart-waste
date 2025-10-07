import React, { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Drawer,
  useTheme,
  useMediaQuery,
  Container,
  Stack,
  Divider
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  Report as ReportIcon,
  Recycling as RecyclingIcon,
  Payment as PaymentIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  LocalShipping as TruckIcon,
  MyLocation as MyLocationIcon
} from '@mui/icons-material';

const SmartWasteDashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [complaintDialogOpen, setComplaintDialogOpen] = useState(false);
  const [newComplaint, setNewComplaint] = useState({
    type: '',
    description: '',
    location: ''
  });

  // Mock data
  const user = {
    name: 'Alex Johnson',
    profilePic: 'https://i.pravatar.cc/150?img=12',
    address: '123 Green Street, Eco City'
  };

  const pickupStatus = {
    nextPickup: '2 days',
    status: 'scheduled',
    lastPickup: '2023-10-15'
  };

  const collectionHistory = [
    { id: 1, date: '2023-10-15', time: '09:30 AM', status: 'completed' },
    { id: 2, date: '2023-10-08', time: '10:15 AM', status: 'completed' },
    { id: 3, date: '2023-10-01', time: '09:45 AM', status: 'completed' },
    { id: 4, date: '2023-09-24', time: '--', status: 'missed' },
  ];

  const notifications = [
    { id: 1, type: 'warning', message: 'Missed pickup on Sept 24', time: '2 days ago', read: false },
    { id: 2, type: 'info', message: 'New recycling guidelines available', time: '1 week ago', read: true },
    { id: 3, type: 'success', message: 'Your complaint has been resolved', time: '3 days ago', read: true },
  ];

  const nearbyTrucks = [
    { id: 1, distance: '0.8 km', status: 'active' },
    { id: 2, distance: '1.2 km', status: 'active' },
    { id: 3, distance: '2.1 km', status: 'inactive' },
  ];

  const complaintTypes = [
    { value: 'missed-pickup', label: 'Missed Pickup' },
    { value: 'overflowing-bin', label: 'Overflowing Bin' },
    { value: 'damaged-bin', label: 'Damaged Bin' },
    { value: 'illegal-dumping', label: 'Illegal Dumping' },
    { value: 'other', label: 'Other Issue' },
  ];

  const navItems = [
    { id: 'home', label: 'Home', icon: <MyLocationIcon /> },
    { id: 'requests', label: 'My Requests', icon: <HistoryIcon /> },
    { id: 'report', label: 'Report Issue', icon: <ReportIcon /> },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
    { id: 'logout', label: 'Logout', icon: <LogoutIcon /> },
  ];

  const quickActions = [
    { label: 'Report Issue', icon: <ReportIcon />, color: 'warning' },
    { label: 'Request Pickup', icon: <ScheduleIcon />, color: 'primary' },
    { label: 'Recycling Info', icon: <RecyclingIcon />, color: 'success' },
    { label: 'Make Payment', icon: <PaymentIcon />, color: 'info' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    console.log('Complaint submitted:', newComplaint);
    setComplaintDialogOpen(false);
    setNewComplaint({ type: '', description: '', location: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewComplaint(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getStatusChip = (status) => {
    const config = {
      completed: { color: 'success', icon: <CheckCircleIcon /> },
      scheduled: { color: 'primary', icon: <ScheduleIcon /> },
      missed: { color: 'error', icon: <WarningIcon /> }
    };
    
    const { color, icon } = config[status] || config.scheduled;
    
    return (
      <Chip
        icon={icon}
        label={status.charAt(0).toUpperCase() + status.slice(1)}
        color={color}
        size="small"
        variant="filled"
      />
    );
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'warning': return <WarningIcon color="warning" />;
      case 'info': return <InfoIcon color="info" />;
      case 'success': return <CheckCircleIcon color="success" />;
      default: return <InfoIcon />;
    }
  };

  // Drawer content
  const drawer = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <RecyclingIcon color="primary" />
        EcoCity Waste
      </Typography>
      <Divider sx={{ my: 2 }} />
      <List>
        {navItems.map((item) => (
          <ListItem
            key={item.id}
            button
            sx={{
              borderRadius: 1,
              mb: 0.5,
              '&:hover': {
                backgroundColor: theme.palette.action.hover,
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          backgroundColor: 'white',
          color: 'text.primary',
          boxShadow: 1
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          <RecyclingIcon sx={{ color: 'success.main', mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: 'success.main', fontWeight: 'bold' }}>
            SmartWaste
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton color="inherit">
              <Badge badgeContent={1} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            <Avatar sx={{ width: 32, height: 32 }} src={user.profilePic} />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Navigation Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 240,
            backgroundColor: 'white'
          },
        }}
        open
      >
        {drawer}
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Container maxWidth="xl">
          {/* Welcome Section */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={8}>
              <Card sx={{ background: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar 
                      src={user.profilePic} 
                      sx={{ width: 64, height: 64, border: '3px solid white' }}
                    />
                    <Box>
                      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Hello, {user.name}!
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        Welcome to your waste management dashboard
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: 'success.main', color: 'white' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TruckIcon sx={{ fontSize: 40, opacity: 0.9 }} />
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        Next Pickup
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {pickupStatus.nextPickup}
                      </Typography>
                      {getStatusChip(pickupStatus.status)}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Map and Actions Section */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {/* Map Section */}
            <Grid item xs={12} lg={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationIcon color="primary" />
                    Nearby Collection Vehicles
                  </Typography>
                  
                  <Box 
                    sx={{ 
                      height: 300, 
                      background: 'linear-gradient(135deg, #a5d6a7, #c8e6c9)',
                      borderRadius: 1,
                      position: 'relative',
                      mt: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden'
                    }}
                  >
                    {/* Mock Map with Truck Markers */}
                    {nearbyTrucks.map((truck, index) => (
                      <Box
                        key={truck.id}
                        sx={{
                          position: 'absolute',
                          left: `${20 + index * 25}%`,
                          top: `${30 + index * 15}%`,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 0.5
                        }}
                      >
                        <TruckIcon 
                          sx={{ 
                            fontSize: 32,
                            color: truck.status === 'active' ? 'primary.main' : 'text.disabled',
                            animation: truck.status === 'active' ? 'pulse 2s infinite' : 'none',
                            '@keyframes pulse': {
                              '0%': { transform: 'scale(1)' },
                              '50%': { transform: 'scale(1.1)' },
                              '100%': { transform: 'scale(1)' }
                            }
                          }} 
                        />
                        <Chip 
                          label={truck.distance} 
                          size="small" 
                          variant="filled"
                          color={truck.status === 'active' ? 'primary' : 'default'}
                        />
                      </Box>
                    ))}
                    
                    <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                      Interactive map showing real-time location of waste collection vehicles
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Quick Actions and Notifications */}
            <Grid item xs={12} lg={4}>
              <Stack spacing={3}>
                {/* Quick Actions */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Quick Actions
                    </Typography>
                    <Grid container spacing={1}>
                      {quickActions.map((action, index) => (
                        <Grid item xs={6} key={index}>
                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={action.icon}
                            sx={{ 
                              height: 80,
                              flexDirection: 'column',
                              gap: 1,
                              borderColor: `${action.color}.main`,
                              color: `${action.color}.main`,
                              '&:hover': {
                                borderColor: `${action.color}.dark`,
                                backgroundColor: `${action.color}.light`
                              }
                            }}
                            onClick={() => {
                              if (action.label === 'Report Issue') {
                                setComplaintDialogOpen(true);
                              }
                            }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {action.label}
                            </Typography>
                          </Button>
                        </Grid>
                      ))}
                    </Grid>
                  </CardContent>
                </Card>

                {/* Notifications */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Badge badgeContent={1} color="error">
                        <NotificationsIcon />
                      </Badge>
                      Notifications
                    </Typography>
                    
                    <List dense>
                      {notifications.map((notification) => (
                        <ListItem
                          key={notification.id}
                          sx={{
                            borderLeft: 4,
                            borderColor: `${notification.type}.main`,
                            backgroundColor: notification.read ? 'transparent' : 'action.hover',
                            mb: 1,
                            borderRadius: 1
                          }}
                        >
                          <ListItemIcon sx={{ minWidth: 40 }}>
                            {getNotificationIcon(notification.type)}
                          </ListItemIcon>
                          <ListItemText
                            primary={notification.message}
                            secondary={notification.time}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>

          {/* Collection History */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <HistoryIcon color="primary" />
                Collection History
              </Typography>
              
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Date</strong></TableCell>
                      <TableCell><strong>Time</strong></TableCell>
                      <TableCell><strong>Status</strong></TableCell>
                      <TableCell><strong>Actions</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {collectionHistory.map((record) => (
                      <TableRow key={record.id} hover>
                        <TableCell>{record.date}</TableCell>
                        <TableCell>{record.time}</TableCell>
                        <TableCell>
                          {getStatusChip(record.status)}
                        </TableCell>
                        <TableCell>
                          <IconButton size="small" color="primary">
                            <InfoIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Container>
      </Box>

      {/* Complaint Dialog */}
      <Dialog 
        open={complaintDialogOpen} 
        onClose={() => setComplaintDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ReportIcon color="warning" />
          Report a Waste Issue
          <IconButton
            aria-label="close"
            onClick={() => setComplaintDialogOpen(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <form onSubmit={handleComplaintSubmit}>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField
                select
                name="type"
                label="Issue Type"
                value={newComplaint.type}
                onChange={handleInputChange}
                required
                fullWidth
              >
                {complaintTypes.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                name="location"
                label="Location"
                value={newComplaint.location}
                onChange={handleInputChange}
                placeholder="Enter your address or location"
                required
                fullWidth
              />

              <TextField
                name="description"
                label="Description"
                value={newComplaint.description}
                onChange={handleInputChange}
                placeholder="Please describe the issue in detail..."
                multiline
                rows={4}
                required
                fullWidth
              />
            </Stack>
          </DialogContent>
          
          <DialogActions sx={{ p: 3 }}>
            <Button 
              onClick={() => setComplaintDialogOpen(false)}
              color="inherit"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="contained" 
              color="warning"
              startIcon={<ReportIcon />}
            >
              Submit Report
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default SmartWasteDashboard;
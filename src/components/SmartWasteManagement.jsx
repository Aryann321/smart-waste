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
  Divider,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  RadioGroup,
  Radio,
  FormControl,
  FormLabel,
  InputAdornment,
  CircularProgress,
  Alert,
  Snackbar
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
  MyLocation as MyLocationIcon,
  Person as PersonIcon,
  VpnKey as VpnKeyIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Assignment as AssignmentIcon,
  Route as RouteIcon,
  Speed as SpeedIcon,
  BatteryStd as BatteryIcon,
  Thermostat as ThermostatIcon,
  AccountCircle as AccountCircleIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  QrCode as QrCodeIcon,
  Fingerprint as FingerprintIcon
} from '@mui/icons-material';

// Main Component
const SmartWasteManagement = () => {
  const [currentView, setCurrentView] = useState('citizen'); // 'citizen', 'driver', 'login'
  const [driverId, setDriverId] = useState('');

  return (
    <Box>
      {currentView === 'login' ? (
        <DriverLoginPage 
          onLoginSuccess={(id) => {
            setDriverId(id);
            setCurrentView('driver');
          }}
          onSwitchToCitizen={() => setCurrentView('citizen')}
        />
      ) : currentView === 'driver' ? (
        <DriverDashboard 
          driverId={driverId}
          onLogout={() => setCurrentView('login')}
        />
      ) : (
        <CitizenDashboard 
          onSwitchToDriver={() => setCurrentView('login')}
        />
      )}
    </Box>
  );
};

// Driver Login Component
const DriverLoginPage = ({ onLoginSuccess, onSwitchToCitizen }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loginMethod, setLoginMethod] = useState('password'); // 'password', 'qr', 'biometric'

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (loginData.username === 'driver' && loginData.password === 'password') {
        onLoginSuccess('DRV-2024-001');
      } else {
        setError('Invalid credentials. Try: driver/password');
      }
      setLoading(false);
    }, 1500);
  };

  const handleInputChange = (field, value) => {
    setLoginData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const demoDrivers = [
    { id: 'DRV-2024-001', name: 'John Driver', truck: 'WT-001', route: 'North Zone' },
    { id: 'DRV-2024-002', name: 'Sarah Collector', truck: 'WT-002', route: 'South Zone' },
    { id: 'DRV-2024-003', name: 'Mike Operator', truck: 'WT-003', route: 'East Zone' }
  ];

  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2
      }}
    >
      <Card 
        sx={{ 
          maxWidth: 800,
          width: '100%',
          overflow: 'visible',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          borderRadius: 4
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Grid container>
            {/* Left Side - Branding */}
            <Grid 
              item 
              xs={12} 
              md={6}
              sx={{
                background: 'linear-gradient(135deg, #2ecc71, #27ae60)',
                color: 'white',
                p: 4,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                textAlign: 'center'
              }}
            >
              <Box sx={{ mb: 4 }}>
                <RecyclingIcon sx={{ fontSize: 64, mb: 2 }} />
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                  EcoCity Waste
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Driver Portal
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TruckIcon />
                  Smart Waste Management
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                  Access your routes, schedules, and vehicle information in real-time.
                </Typography>

                <Stack spacing={2} sx={{ mt: 3 }}>
                  {demoDrivers.map((driver, index) => (
                    <Box 
                      key={driver.id}
                      sx={{ 
                        p: 2, 
                        backgroundColor: 'rgba(255,255,255,0.1)', 
                        borderRadius: 2,
                        border: '1px solid rgba(255,255,255,0.2)'
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                        {driver.name}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {driver.truck} • {driver.route}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>

            {/* Right Side - Login Form */}
            <Grid item xs={12} md={6} sx={{ p: 4 }}>
              <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mx: 'auto', mb: 2 }}>
                  <PersonIcon />
                </Avatar>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Driver Login
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Sign in to your driver account
                </Typography>
              </Box>

              {/* Login Method Tabs */}
              <Tabs 
                value={loginMethod} 
                onChange={(e, newValue) => setLoginMethod(newValue)}
                centered
                sx={{ mb: 3 }}
              >
                <Tab 
                  icon={<VpnKeyIcon />} 
                  label="Password" 
                  value="password" 
                />
                <Tab 
                  icon={<QrCodeIcon />} 
                  label="QR Code" 
                  value="qr" 
                />
                <Tab 
                  icon={<FingerprintIcon />} 
                  label="Biometric" 
                  value="biometric" 
                />
              </Tabs>

              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              {loginMethod === 'password' && (
                <form onSubmit={handleLogin}>
                  <Stack spacing={3}>
                    <TextField
                      fullWidth
                      label="Driver ID or Email"
                      value={loginData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AccountCircleIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                    />

                    <TextField
                      fullWidth
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <VpnKeyIcon color="action" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                            >
                              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    <FormControlLabel
                      control={
                        <Switch
                          checked={loginData.rememberMe}
                          onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                        />
                      }
                      label="Remember me"
                    />

                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading}
                      sx={{
                        py: 1.5,
                        background: 'linear-gradient(135deg, #2ecc71, #27ae60)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #27ae60, #219653)',
                        }
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        'Sign In as Driver'
                      )}
                    </Button>
                  </Stack>
                </form>
              )}

              {loginMethod === 'qr' && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <QrCodeIcon sx={{ fontSize: 120, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Scan QR Code
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Use your company app to scan this code for quick login
                  </Typography>
                  <Box 
                    sx={{ 
                      width: 200, 
                      height: 200, 
                      backgroundColor: '#f5f5f5', 
                      mx: 'auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 2,
                      border: '2px dashed #ddd'
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      QR Code Display
                    </Typography>
                  </Box>
                </Box>
              )}

              {loginMethod === 'biometric' && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <FingerprintIcon sx={{ fontSize: 120, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Biometric Authentication
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Use your fingerprint or face ID to login securely
                  </Typography>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<FingerprintIcon />}
                    sx={{ px: 4 }}
                  >
                    Authenticate
                  </Button>
                </Box>
              )}

              <Divider sx={{ my: 3 }} />

              <Box sx={{ textAlign: 'center' }}>
                <Button 
                  onClick={onSwitchToCitizen}
                  color="primary"
                  startIcon={<PersonIcon />}
                >
                  I'm a Citizen
                </Button>
              </Box>

              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Typography variant="caption" color="text.secondary">
                  Demo Credentials: driver / password
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

// Driver Dashboard Component
const DriverDashboard = ({ driverId, onLogout }) => {
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(0);
  const [vehicleStatus, setVehicleStatus] = useState({
    fuel: 85,
    battery: 92,
    temperature: 18,
    weight: 65
  });

  const driverInfo = {
    id: driverId,
    name: 'John Driver',
    email: 'john.driver@ecocity.com',
    phone: '+1 (555) 123-4567',
    truck: 'WT-001',
    route: 'North Zone',
    experience: '3 years',
    rating: 4.8
  };

  const routes = [
    {
      name: 'North Zone Route',
      progress: 65,
      stops: 24,
      completed: 16,
      estimatedTime: '2h 15m',
      nextStop: 'Maple Street - 15 min'
    },
    {
      name: 'Commercial District',
      progress: 30,
      stops: 18,
      completed: 6,
      estimatedTime: '3h 45m',
      nextStop: 'Business Park - 25 min'
    },
    {
      name: 'Residential Area',
      progress: 0,
      stops: 32,
      completed: 0,
      estimatedTime: '4h 30m',
      nextStop: 'Start at Green Valley - 0 min'
    }
  ];

  const todayTasks = [
    { time: '08:00 AM', task: 'Start shift - Vehicle inspection', status: 'completed' },
    { time: '08:30 AM', task: 'Begin North Zone collection', status: 'completed' },
    { time: '10:15 AM', task: 'Break - 15 minutes', status: 'completed' },
    { time: '10:30 AM', task: 'Continue North Zone route', status: 'in-progress' },
    { time: '12:00 PM', task: 'Lunch break', status: 'pending' },
    { time: '01:00 PM', task: 'Start Commercial District', status: 'pending' }
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Avatar src="https://i.pravatar.cc/150?img=8" />
        <Box>
          <Typography variant="h6">{driverInfo.name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {driverInfo.id}
          </Typography>
        </Box>
      </Box>
      
      <Divider sx={{ mb: 2 }} />
      
      <List>
        {['Dashboard', 'Routes', 'Schedule', 'Vehicle', 'Reports', 'Settings'].map((text) => (
          <ListItem key={text} button>
            <ListItemIcon>
              <TruckIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
        <ListItem button onClick={onLogout}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* App Bar */}
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1, backgroundColor: '#2c3e50' }}>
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
          
          <TruckIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Driver Portal - {driverInfo.truck}
          </Typography>

          <Chip 
            label={`Route: ${driverInfo.route}`} 
            variant="outlined" 
            sx={{ color: 'white', borderColor: 'white', mr: 2 }}
          />
          
          <IconButton color="inherit">
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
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
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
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
            width: 280,
            backgroundColor: '#2c3e50',
            color: 'white'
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
              <Card sx={{ background: 'linear-gradient(135deg, #3498db, #2980b9)', color: 'white' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Welcome back, {driverInfo.name}!
                      </Typography>
                      <Typography variant="h6">
                        {driverInfo.truck} • {driverInfo.route}
                      </Typography>
                      <Typography variant="body1" sx={{ opacity: 0.9, mt: 1 }}>
                        You have {routes[currentRoute].stops - routes[currentRoute].completed} stops remaining today
                      </Typography>
                    </Box>
                    <Avatar 
                      src="https://i.pravatar.cc/150?img=8"
                      sx={{ width: 80, height: 80, border: '3px solid white' }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: '#27ae60', color: 'white' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <RouteIcon sx={{ fontSize: 40, opacity: 0.9 }} />
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        Current Route
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {routes[currentRoute].progress}%
                      </Typography>
                      <Chip 
                        label={routes[currentRoute].nextStop} 
                        size="small"
                        sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Routes and Vehicle Status */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {/* Current Route */}
            <Grid item xs={12} lg={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <RouteIcon color="primary" />
                    Active Route: {routes[currentRoute].name}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Route Progress</Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {routes[currentRoute].progress}%
                      </Typography>
                    </Box>
                    <Box 
                      sx={{ 
                        width: '100%', 
                        height: 8, 
                        backgroundColor: '#f0f0f0', 
                        borderRadius: 4,
                        overflow: 'hidden'
                      }}
                    >
                      <Box 
                        sx={{ 
                          width: `${routes[currentRoute].progress}%`, 
                          height: '100%', 
                          background: 'linear-gradient(135deg, #2ecc71, #27ae60)',
                          borderRadius: 4
                        }}
                      />
                    </Box>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center', p: 2, backgroundColor: '#f8f9fa', borderRadius: 2 }}>
                        <Typography variant="h4" color="primary" fontWeight="bold">
                          {routes[currentRoute].stops}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Stops
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center', p: 2, backgroundColor: '#f8f9fa', borderRadius: 2 }}>
                        <Typography variant="h4" color="success.main" fontWeight="bold">
                          {routes[currentRoute].completed}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Completed
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center', p: 2, backgroundColor: '#f8f9fa', borderRadius: 2 }}>
                        <Typography variant="h4" color="warning.main" fontWeight="bold">
                          {routes[currentRoute].stops - routes[currentRoute].completed}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Remaining
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Box sx={{ textAlign: 'center', p: 2, backgroundColor: '#f8f9fa', borderRadius: 2 }}>
                        <Typography variant="h6" color="info.main" fontWeight="bold">
                          {routes[currentRoute].estimatedTime}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Est. Time
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Button 
                    variant="contained" 
                    startIcon={<CheckCircleIcon />}
                    sx={{ mt: 2 }}
                    fullWidth
                    size="large"
                  >
                    Mark Next Stop Complete
                  </Button>
                </CardContent>
              </Card>

              {/* Today's Schedule */}
              <Card sx={{ mt: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Today's Schedule
                  </Typography>
                  <List>
                    {todayTasks.map((task, index) => (
                      <ListItem
                        key={index}
                        sx={{
                          borderLeft: 4,
                          borderColor: 
                            task.status === 'completed' ? 'success.main' :
                            task.status === 'in-progress' ? 'warning.main' : 'grey.300',
                          mb: 1,
                          backgroundColor: 
                            task.status === 'in-progress' ? 'warning.light' : 'transparent'
                        }}
                      >
                        <ListItemIcon>
                          {task.status === 'completed' && <CheckCircleIcon color="success" />}
                          {task.status === 'in-progress' && <ScheduleIcon color="warning" />}
                          {task.status === 'pending' && <ScheduleIcon color="disabled" />}
                        </ListItemIcon>
                        <ListItemText
                          primary={task.task}
                          secondary={task.time}
                        />
                        <Chip 
                          label={task.status} 
                          size="small"
                          color={
                            task.status === 'completed' ? 'success' :
                            task.status === 'in-progress' ? 'warning' : 'default'
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Vehicle Status and Quick Actions */}
            <Grid item xs={12} lg={4}>
              <Stack spacing={3}>
                {/* Vehicle Status */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <TruckIcon color="primary" />
                      Vehicle Status
                    </Typography>
                    
                    <Stack spacing={2}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <SpeedIcon color="info" />
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body2">Fuel Level</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ flexGrow: 1, height: 6, backgroundColor: '#f0f0f0', borderRadius: 3 }}>
                              <Box 
                                sx={{ 
                                  width: `${vehicleStatus.fuel}%`, 
                                  height: '100%', 
                                  backgroundColor: vehicleStatus.fuel > 20 ? '#2ecc71' : '#e74c3c',
                                  borderRadius: 3
                                }} 
                              />
                            </Box>
                            <Typography variant="body2" fontWeight="bold">
                              {vehicleStatus.fuel}%
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <BatteryIcon color="success" />
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body2">Battery</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ flexGrow: 1, height: 6, backgroundColor: '#f0f0f0', borderRadius: 3 }}>
                              <Box 
                                sx={{ 
                                  width: `${vehicleStatus.battery}%`, 
                                  height: '100%', 
                                  backgroundColor: '#3498db',
                                  borderRadius: 3
                                }} 
                              />
                            </Box>
                            <Typography variant="body2" fontWeight="bold">
                              {vehicleStatus.battery}%
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <ThermostatIcon color="warning" />
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body2">Compartment Temp</Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {vehicleStatus.temperature}°C
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <AssignmentIcon color="secondary" />
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body2">Current Load</Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {vehicleStatus.weight}%
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Quick Actions
                    </Typography>
                    <Stack spacing={1}>
                      <Button variant="outlined" startIcon={<ReportIcon />} fullWidth>
                        Report Issue
                      </Button>
                      <Button variant="outlined" startIcon={<LocationIcon />} fullWidth>
                        Update Location
                      </Button>
                      <Button variant="outlined" startIcon={<ScheduleIcon />} fullWidth>
                        Break Time
                      </Button>
                      <Button variant="outlined" startIcon={<AssignmentIcon />} fullWidth>
                        Daily Report
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>

                {/* Emergency Contacts */}
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Emergency Contacts
                    </Typography>
                    <Stack spacing={1}>
                      <Button variant="contained" color="error" startIcon={<PhoneIcon />} fullWidth>
                        Dispatch Center
                      </Button>
                      <Button variant="contained" color="warning" startIcon={<PhoneIcon />} fullWidth>
                        Maintenance
                      </Button>
                      <Button variant="contained" color="info" startIcon={<PhoneIcon />} fullWidth>
                        Supervisor
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

// Citizen Dashboard Component (Simplified for this example)
const CitizenDashboard = ({ onSwitchToDriver }) => {
  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        Citizen Dashboard
      </Typography>
      <Typography variant="body1" gutterBottom>
        This is the citizen interface for waste management
      </Typography>
      <Button 
        variant="outlined" 
        onClick={onSwitchToDriver}
        startIcon={<TruckIcon />}
        sx={{ mt: 2 }}
      >
        Switch to Driver Portal
      </Button>
    </Box>
  );
};

export default SmartWasteManagement;
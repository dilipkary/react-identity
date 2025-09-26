import React from 'react';
import { ThemeProvider, Box, AppBar, Toolbar, Typography, Drawer, List, ListItemIcon, ListItemText, Container } from '@mui/material';
import ListItemButton from '@mui/material/ListItemButton';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SecurityIcon from '@mui/icons-material/Security';
import GroupIcon from '@mui/icons-material/Group';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import StorageIcon from '@mui/icons-material/Storage';
import ListAltIcon from '@mui/icons-material/ListAlt';
import ErrorIcon from '@mui/icons-material/Error';
import SettingsIcon from '@mui/icons-material/Settings';
import DashboardIcon2 from '@mui/icons-material/Dashboard';
import Button from '@mui/material/Button';
import azureTheme from './theme';
import LoginForm from './LoginForm';
import './App.css';
import ClientsTable from './ClientsTable';
import UsersTable from './UsersTable';
import PlaceholderView from './PlaceholderView';
import RolesTable from './RolesTable';
import IdentityResourcesTable from './IdentityResourcesTable';
import ApiResourcesTable from './ApiResourcesTable';
import ApiScopesTable from './ApiScopesTable';
import IdentityProvidersTable from './IdentityProvidersTable';
import PersistentGrantsTable from './PersistentGrantsTable';
import KeysTable from './KeysTable';
import AuditLogsTable from './AuditLogsTable';
import ErrorLogsTable from './ErrorLogsTable';
import SettingsPanel from './SettingsPanel';
import HealthPanel from './HealthPanel';
import DashboardPanel from './DashboardPanel';

function App() {
  // Use sessionStorage for token persistence (cleared on tab close)
  const [accessToken, setAccessTokenState] = React.useState<string | null>(
    () => sessionStorage.getItem('accessToken')
  );
  const [userInfo, setUserInfo] = React.useState<any>(null);

  // Store token in sessionStorage on login
  const setAccessToken = (token: string | null) => {
    setAccessTokenState(token);
    if (token) {
      sessionStorage.setItem('accessToken', token);
    } else {
      sessionStorage.removeItem('accessToken');
    }
  };

  React.useEffect(() => {
    if (accessToken) {
      // Decode JWT to get user info (simple base64 decode, not validated)
      const payload = accessToken.split('.')[1];
      try {
        const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
        setUserInfo(decoded);
      } catch {
        setUserInfo(null);
      }
    } else {
      setUserInfo(null);
    }
  }, [accessToken]);

  // Simple role check for admin
  const hasAdminRole = () => {
    if (!userInfo) return false;
    const roles = userInfo.role || userInfo.roles;
    if (Array.isArray(roles)) {
      return roles.includes('admin') || roles.includes('Administrator');
    }
    return roles === 'admin' || roles === 'Administrator';
  };

  // Sidebar category state
  const [mainView, setMainView] = React.useState<
    | 'clients'
    | 'users'
    | 'roles'
    | 'identityResources'
    | 'apiResources'
    | 'apiScopes'
    | 'identityProviders'
    | 'persistentGrants'
    | 'keys'
    | 'auditLogs'
    | 'errorLogs'
    | 'settings'
    | 'health'
    | 'dashboard'
    | null
  >('clients');
  const [openClients, setOpenClients] = React.useState(true);
  const [openUsers, setOpenUsers] = React.useState(false);
  const [openLogs, setOpenLogs] = React.useState(false);
  const [openOther, setOpenOther] = React.useState(false);
  const drawerWidth = 220;

  // Logout handler
  const handleLogout = () => {
    setAccessToken(null);
    setUserInfo(null);
  };

  return (
    <ThemeProvider theme={azureTheme}>
      <>
        {!accessToken ? (
          <LoginForm onLogin={setAccessToken} />
        ) : (
          <Box sx={{ display: 'flex' }}>
            <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }} color="primary">
              <Toolbar>
                <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                  Azure Admin Dashboard
                </Typography>
                {userInfo && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body1" color="inherit">
                      {userInfo.name || userInfo.sub}
                    </Typography>
                    <Button color="inherit" onClick={handleLogout} variant="outlined" size="small">
                      Logout
                    </Button>
                  </Box>
                )}
              </Toolbar>
            </AppBar>
            <Drawer
              variant="permanent"
              sx={{
                width: drawerWidth,
                flexShrink: 0,
                height: 'calc(100vh - 20px)',
                position: 'fixed',
                left: 0,
                top: 10,
                [`& .MuiDrawer-paper`]: {
                  width: drawerWidth,
                  boxSizing: 'border-box',
                  background: '#F3F2F1',
                  height: 'calc(100vh - 20px)',
                  borderRight: '1px solid #e0e0e0',
                  boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
                  marginTop: '10px',
                  marginBottom: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                },
              }}
            >
              <Toolbar sx={{ minHeight: '64px' }} />
              <Box sx={{ overflow: 'auto', flex: 1 }}>
                <List>
                  {/* Dashboard */}
                  <ListItemButton onClick={() => setMainView('dashboard')}>
                    <ListItemIcon><DashboardIcon2 color="primary" /></ListItemIcon>
                    <ListItemText primary="Dashboard" />
                  </ListItemButton>
                  {/* Users & Roles (moved above Clients & Resources) */}
                  <ListItemButton onClick={() => setOpenUsers(!openUsers)}>
                    <ListItemIcon><PeopleIcon color="primary" /></ListItemIcon>
                    <ListItemText primary="Users & Roles" />
                    {openUsers ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>
                  <Collapse in={openUsers} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('users')}><ListItemIcon><PersonIcon /></ListItemIcon><ListItemText primary="Users" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('roles')}><ListItemIcon><GroupIcon /></ListItemIcon><ListItemText primary="Roles" /></ListItemButton>
                    </List>
                  </Collapse>
                  {/* Clients & Resources */}
                  <ListItemButton onClick={() => setOpenClients(!openClients)}>
                    <ListItemIcon><StorageIcon color="primary" /></ListItemIcon>
                    <ListItemText primary="Clients & Resources" />
                    {openClients ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>
                  <Collapse in={openClients} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('clients')}><ListItemIcon><AssignmentIndIcon /></ListItemIcon><ListItemText primary="Clients" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('identityResources')}><ListItemIcon><VpnKeyIcon /></ListItemIcon><ListItemText primary="Identity Resources" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('apiResources')}><ListItemIcon><StorageIcon /></ListItemIcon><ListItemText primary="API Resources" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('apiScopes')}><ListItemIcon><StorageIcon /></ListItemIcon><ListItemText primary="API Scopes" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('identityProviders')}><ListItemIcon><AssignmentIndIcon /></ListItemIcon><ListItemText primary="Identity Providers" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('persistentGrants')}><ListItemIcon><VpnKeyIcon /></ListItemIcon><ListItemText primary="Persistent Grants" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('keys')}><ListItemIcon><VpnKeyIcon /></ListItemIcon><ListItemText primary="Keys" /></ListItemButton>
                    </List>
                  </Collapse>
                  {/* Logs */}
                  <ListItemButton onClick={() => setOpenLogs(!openLogs)}>
                    <ListItemIcon><ListAltIcon color="primary" /></ListItemIcon>
                    <ListItemText primary="Logs" />
                    {openLogs ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>
                  <Collapse in={openLogs} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('auditLogs')}><ListItemIcon><ListAltIcon /></ListItemIcon><ListItemText primary="Audit Logs" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('errorLogs')}><ListItemIcon><ErrorIcon /></ListItemIcon><ListItemText primary="Error Logs" /></ListItemButton>
                    </List>
                  </Collapse>
                  {/* Other */}
                  <ListItemButton onClick={() => setOpenOther(!openOther)}>
                    <ListItemIcon><SettingsIcon color="primary" /></ListItemIcon>
                    <ListItemText primary="Other" />
                    {openOther ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>
                  <Collapse in={openOther} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('settings')}><ListItemIcon><SettingsIcon /></ListItemIcon><ListItemText primary="Settings" /></ListItemButton>
                      <ListItemButton sx={{ pl: 4 }} onClick={() => setMainView('health')}><ListItemIcon><DashboardIcon2 /></ListItemIcon><ListItemText primary="Health" /></ListItemButton>
                    </List>
                  </Collapse>
                </List>
              </Box>
            </Drawer>
            <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default', p: 0, display: 'flex', flexDirection: 'column', ml: `${drawerWidth}px` }}>
              <Toolbar />
              <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                
                {/* Main content area: show table/view based on sidebar selection */}
                <Box sx={{ flex: 1, mt: 4, display: 'flex', flexDirection: 'column' }}>
                  {mainView === 'clients' && <ClientsTable />}
                  {mainView === 'users' && <UsersTable />}
                  {mainView === 'roles' && <RolesTable />}
                  {mainView === 'identityResources' && <IdentityResourcesTable />}
                  {mainView === 'apiResources' && <ApiResourcesTable />}
                  {mainView === 'apiScopes' && <ApiScopesTable />}
                  {mainView === 'identityProviders' && <IdentityProvidersTable />}
                  {mainView === 'persistentGrants' && <PersistentGrantsTable />}
                  {mainView === 'keys' && <KeysTable />}
                  {mainView === 'auditLogs' && <AuditLogsTable />}
                  {mainView === 'errorLogs' && <ErrorLogsTable />}
                  {mainView === 'settings' && <SettingsPanel />}
                  {mainView === 'health' && <HealthPanel />}
                  {mainView === 'dashboard' && <DashboardPanel />}
                </Box>
              </Box>
            </Box>
          </Box>
        )}
      </>
    </ThemeProvider>
  );
}

export default App;

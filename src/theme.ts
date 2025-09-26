import { createTheme } from '@mui/material/styles';

const azureTheme = createTheme({
  palette: {
    primary: {
      main: '#0078D4', // Azure blue
    },
    secondary: {
      main: '#2B88D8',
    },
    background: {
      default: '#F3F2F1',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: 'Segoe UI, Roboto, Arial, sans-serif',
  },
});

export default azureTheme;

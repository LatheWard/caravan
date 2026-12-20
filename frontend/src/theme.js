import { createTheme } from "@mui/material";

const themeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: '#00296b'
    },
    secondary: {
      main: '#ffd500'
    },
    info: {
      main: '#008cff'
    },
    success: {
      main: '#24992c'
    },
    background: {
      default: '#dbebff',
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: '25px',
        },
        h1: {
          fontSize: '3rem',
          fontWeight: 800,
        },
        h2: {
          fontSize: '2rem',
          fontWeight: 600,
        },
        h3: {
          fontSize: '1.25rem',
          fontWeight: 600,
        }
      },
    },
  },
  typography: {
    fontFamily: ['IBM Plex Mono', 'sans-serif'].join(','),
  },

};

export const theme = createTheme(themeOptions);


import { alpha, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7C3AED', // Nubien Violet Accent
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFFFFF',
      contrastText: '#000000',
    },
    background: {
      default: '#000000', // Pure black background
      paper: '#111111',   // Elevated dark gray for cards
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#999999', // Muted Gray
    },
    divider: 'rgba(255, 255, 255, 0.08)',
  },
  typography: {
    fontFamily: '"Inter", "Plus Jakarta Sans", "Roboto", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '4.5rem',
      lineHeight: 1.1,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '3.5rem',
      lineHeight: 1.2,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      letterSpacing: '-0.01em',
    },
    subtitle1: {
      fontSize: '1.25rem',
      color: '#999999',
      lineHeight: 1.6,
      fontWeight: 400,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: '#999999',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 500,
      color: 'rgba(255, 255, 255, 0.72)',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.02em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'manipulation',
        },
        body: {
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'manipulation',
        },
        '*': {
          WebkitTapHighlightColor: 'transparent',
        },
        'button, a, input, textarea, select, [role="button"], [role="link"]': {
          WebkitTapHighlightColor: 'transparent',
        },
        'button:active, a:active, button:focus-visible, a:focus-visible, [role="button"]:active, [role="link"]:active, [role="button"]:focus-visible, [role="link"]:focus-visible': {
          outline: 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: 'none',
          backgroundColor: alpha(theme.palette.background.default, 0.7),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${theme.palette.divider}`,
          boxShadow: 'none',
        }),
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 80,
          '@media (min-width: 0px)': {
            minHeight: 80,
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: '#111111',
          border: '1px solid rgba(255,255,255,0.08)',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: 'transparent',
          '&:hover, &:focus-visible': {
            backgroundColor: 'rgba(124, 58, 237, 0.1)',
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: 'transparent',
          transition: 'background-color 180ms ease, transform 180ms ease',
          '&:hover': {
            backgroundColor: 'rgba(138, 43, 226, 0.1)',
          },
          '&:focus-visible': {
            outline: 'none',
          },
          '&:active': {
            transform: 'scale(0.99)',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: 'transparent',
          transition: 'background-color 180ms ease, transform 180ms ease',
          '&:focus-visible': {
            outline: 'none',
          },
          '&:active': {
            transform: 'scale(0.96)',
          },
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: false,
      },
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'manipulation',
          transition: 'transform 180ms ease, box-shadow 180ms ease',
          '&:active': {
            transform: 'scale(0.98)',
          },
          '&:focus-visible': {
            outline: 'none',
          },
        },
      },
    },
    // @ts-ignore: MuiTouchRipple is missing from the default MUI component types but valid in runtime
    MuiTouchRipple: {
      styleOverrides: {
        root: {
          color: '#8A2BE2',
          opacity: 0.24,
        },
        child: {
          backgroundColor: '#8A2BE2',
          opacity: 0.18,
        },
        childLeaving: {
          animationDuration: '180ms',
        },
        childPulsate: {
          animationDuration: '180ms',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '999px', // Pill shape
          padding: '12px 28px',
          boxShadow: 'none',
          transition: 'all 0.3s ease',
          touchAction: 'manipulation',
          WebkitTapHighlightColor: 'transparent',
          '&:active': {
            transform: 'scale(0.98)',
          },
          '&:focus-visible': {
            outline: 'none',
          },
          '&:hover': {
            boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'secondary' },
          style: {
            backgroundColor: '#FFFFFF',
            color: '#000000',
            '&:hover': {
              backgroundColor: '#E5E5E5',
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.2)',
            },
          },
        },
        {
          props: { variant: 'outlined' },
          style: {
            borderColor: 'rgba(255, 255, 255, 0.1)',
            color: '#FFFFFF',
            '&:hover': {
              borderColor: 'rgba(255, 255, 255, 0.3)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              boxShadow: 'none',
            },
          },
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#111111',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '24px',
          transition: 'transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            borderColor: 'rgba(124, 58, 237, 0.3)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          }
        },
      },
    },
  },
});

export default theme;

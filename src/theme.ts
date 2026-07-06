import { alpha, createTheme } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material';

export const getTheme = (mode: PaletteMode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#007CC4', // Aanseaa Blue Accent
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: mode === 'dark' ? '#FFFFFF' : '#000000',
      contrastText: mode === 'dark' ? '#000000' : '#FFFFFF',
    },
    background: {
      default: mode === 'dark' ? '#080F25' : '#FFFDF5', // Near-white with a warm hint of gold
      paper: mode === 'dark' ? '#101935' : '#FAF5E6',   // Very light goldish-cream paper
    },
    text: {
      primary: mode === 'dark' ? '#ffffffff' : '#111827',
      secondary: mode === 'dark' ? '#94A3B8' : '#5F6B84',
    },
    divider: 'rgba(140, 140, 140, 0.22)',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Inter", "Roboto", sans-serif',
    h1: {
      fontWeight: 600,
      fontSize: '2.0rem',
      lineHeight: 1.1,
      letterSpacing: '-0.04em',
      '@media (min-width:600px)': {
        fontSize: '2.75rem',
      },
      '@media (min-width:900px)': {
        fontSize: '3.5rem',
      },
      '@media (min-width:1200px)': {
        fontSize: '4.0rem',
      },
    },
    h2: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.2,
      letterSpacing: '-0.03em',
      '@media (min-width:600px)': {
        fontSize: '1.85rem',
      },
      '@media (min-width:900px)': {
        fontSize: '2.25rem',
      },
      '@media (min-width:1200px)': {
        fontSize: '2.5rem',
      },
    },
    h3: {
      fontWeight: 500,
      fontSize: '1.25rem',
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      '@media (min-width:600px)': {
        fontSize: '1.45rem',
      },
      '@media (min-width:900px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:1200px)': {
        fontSize: '1.85rem',
      },
    },
    h4: {
      fontWeight: 500,
      fontSize: '1.15rem',
      letterSpacing: '-0.01em',
      '@media (min-width:600px)': {
        fontSize: '1.25rem',
      },
      '@media (min-width:900px)': {
        fontSize: '1.35rem',
      },
      '@media (min-width:1200px)': {
        fontSize: '1.5rem',
      },
    },
    subtitle1: {
      fontSize: '1.25rem',
      color: mode === 'dark' ? '#999999' : '#666666',
      lineHeight: 1.6,
      fontWeight: 400,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: mode === 'dark' ? '#999999' : '#666666',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 500,
      color: mode === 'dark' ? 'rgba(255, 255, 255, 0.72)' : 'rgba(0, 0, 0, 0.72)',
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
          backgroundColor: mode === 'dark' ? '#080F25' : '#FFFDF5',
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
          backgroundColor: alpha(theme.palette.background.default, 0.72),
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
        paper: ({ theme }) => ({
          backgroundImage: 'none',
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          WebkitTapHighlightColor: 'transparent',
          '&:hover, &:focus-visible': {
            backgroundColor: 'rgba(0, 124, 196, 0.1)',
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
            backgroundColor: 'rgba(0, 124, 196, 0.1)',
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
    // @ts-expect-error: MuiTouchRipple is missing from the default MUI component types but valid in runtime
    MuiTouchRipple: {
      styleOverrides: {
        root: {
          color: '#007CC4',
          opacity: 0.24,
        },
        child: {
          backgroundColor: '#007CC4',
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
            boxShadow: '0 0 20px rgba(0, 124, 196, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'secondary' },
          style: ({ theme }) => ({
            backgroundColor: theme.palette.mode === 'dark' ? '#FFFFFF' : '#0F172A',
            color: theme.palette.mode === 'dark' ? '#000000' : '#FFFFFF',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? '#E5E5E5' : '#1E293B',
              boxShadow: theme.palette.mode === 'dark' ? '0 0 20px rgba(255, 255, 255, 0.2)' : '0 0 20px rgba(0, 0, 0, 0.2)',
            },
          }),
        },
        {
          props: { variant: 'outlined' },
          style: ({ theme }) => ({
            borderColor: theme.palette.divider,
            color: theme.palette.text.primary,
            '&:hover': {
              borderColor: alpha(theme.palette.text.primary, 0.3),
              backgroundColor: alpha(theme.palette.text.primary, 0.05),
              boxShadow: 'none',
            },
          }),
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: 'none',
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: '24px',
          transition: 'transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            borderColor: alpha(theme.palette.primary.main, 0.3),
            boxShadow: theme.palette.mode === 'dark' ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.1)',
          }
        }),
      },
    },
  },
});


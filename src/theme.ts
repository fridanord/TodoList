import { createTheme, alpha } from '@mui/material/styles';

const PURPLE = '#ae00ffff';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: PURPLE, contrastText: '#fff' },
    background: { default: 'transparent' },
  },

  
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: 'transparent' },
      },
    },


    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: alpha('#0000003b', 0.18),
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: alpha('#000', 0.36),
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.primary.main,
            boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.1)}`,
          },
        }),
        input: ({ theme }) => ({
          caretColor: theme.palette.primary.main,
          '::selection': { backgroundColor: alpha(theme.palette.primary.main, 0.2) },
        }),
      },
    },

 
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: alpha('#000', 0.55),
          '&.Mui-focused': { color: alpha('#000', 0.7) },
        },
      },
    },


    MuiToggleButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: 'none',                 // fix this.
          borderRadius: 10,
          textTransform: 'none',
          color: '#000',
          transition: 'all .22s ease',

          
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.15),
            boxShadow: '0 3px 10px rgba(0,0,0,0.15)',
            transform: 'translateY(-1px)',
          },

          
          '&.Mui-selected': {
            backgroundColor: alpha(theme.palette.primary.main, 0.25),
            color: '#fff',
            boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
          },

          
          '&.Mui-selected:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.35),
            boxShadow: '0 6px 18px rgba(0,0,0,0.25)',
            transform: 'translateY(-1px)',
          },

          '&:active': {
            transform: 'translateY(0)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          },
        }),
      },
    },

    
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: { border: 'none' },
        grouped: {
          border: 'none',
          '&:not(:first-of-type)': { marginLeft: 8, borderLeft: 'none' },
          '&.Mui-selected': { border: 'none' },
        },
      },
    },

    
    MuiButton: {
      styleOverrides: {
        containedPrimary: ({ theme }) => ({
          backgroundColor: theme.palette.primary.main,
          '&:hover': { backgroundColor: '#9500ffff', color: '#ffffffff' },
        }),
        outlinedPrimary: ({ theme }) => ({
          borderColor: theme.palette.primary.main,
          '&:hover': {
            borderColor: '#000000ff',
            backgroundColor: alpha('#000000ff', 0.06),
          },
        }),
        root: {
          '&.Mui-focusVisible': {
            outline: 'none',
            boxShadow: '0 0 0 3px rgba(0,0,0,0.25)',
          },
        },
      },
      variants: [
        {
          props: { variant: 'glass' as any },
          style: {
            color: '#fff',
            fontWeight: 500,
            textTransform: 'none',
            borderRadius: '9999px',
            background: 'rgba(255, 255, 255, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(12px) saturate(180%)',
            WebkitBackdropFilter: 'blur(12px) saturate(180%)',
            boxShadow:
              'inset 1px 1px 2px rgba(255,255,255,0.4), inset -1px -1px 2px rgba(0,0,0,0.1), 0 8px 32px rgba(0,0,0,0.1)',
            transition: '0.3s ease',
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.35)',
              boxShadow:
                'inset 1px 1px 2px rgba(255,255,255,0.5), inset -1px -1px 2px rgba(0,0,0,0.15), 0 12px 36px rgba(0,0,0,0.15)',
              transform: 'translateY(-1px)',
            },
            '&:active': {
              transform: 'translateY(0)',
              background: 'rgba(255, 255, 255, 0.3)',
            },
          },
        },
      ],
    },
  },

  
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 13,
    h1: { fontWeight: 600 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 500 },
    h4: { fontWeight: 500 },
    body1: { fontWeight: 400 },
    body2: { fontWeight: 400 },
  },
});




import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Link as MuiLink,
  Menu,
  MenuItem,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Tooltip,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import aanseaaLogo from '../assets/aanseaa-logo.png';
import { useThemeMode } from '../ThemeContext';

export interface NavbarProps {
  logoSrc?: string;
  /** Absolute or app-relative URL for employee login */
  employeeLoginHref?: string;
}

/** Single navigation target */
export interface NavPath {
  label: string;
  path: string;
}

/** Dropdown group */
export interface NavDropdownGroup {
  label: string;
  items: NavPath[];
}

const NAV_SINGLE: NavPath[] = [
  { label: 'Home', path: '/' },
];

const NAV_CORPORATE: NavDropdownGroup = {
  label: 'Company',
  items: [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact Us', path: '/contact' },
  ],
};

const NAV_SOLUTIONS: NavDropdownGroup = {
  label: 'Product',
  items: [
    { label: 'Products', path: '/products' },
    { label: 'Services', path: '/services' },
  ],
};

const NAVBAR_GLASS_BACKGROUND = 'rgba(20, 26, 33, 0.62)';
const NAVBAR_GLASS_BACKGROUND_IDLE = 'rgba(20, 26, 33, 0.5)';

const MENU_PAPER_SX = {
  mt: 1.6,
  overflow: 'visible',
  filter: 'drop-shadow(0px 8px 24px rgba(0,0,0,0.45))',
  backgroundColor: `${NAVBAR_GLASS_BACKGROUND} !important`,
  backgroundImage: 'none !important',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 2,
  width: 208,
  '& .MuiMenuItem-root': {
    typography: 'body2',
    py: 1.25,
    px: 2,
    color: 'rgba(255,255,255,0.92)',
    transition: 'background-color 0.2s ease, color 0.2s ease',
    '&:hover': {
      backgroundColor: 'rgba(255,255,255,0.08)',
    },
  },
} as const;

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

const navLinkUnderlineSx = {
  position: 'relative' as const,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 0.25,
  color: 'rgba(255,255,255,0.92) !important',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -6,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.85)',
    transform: 'scaleX(0)',
    transformOrigin: 'left',
    transition: 'transform 0.22s ease',
  },
  '&:hover': {
    color: '#FFFFFF !important',
    '&::after': {
      transform: 'scaleX(1)',
    },
  },
};

const mobileNavItemSx = {
  mx: 0,
  my: 0,
  px: 2.25,
  py: 1.45,
  borderRadius: 0,
  color: 'rgba(255,255,255,0.92)',
  border: '1px solid transparent',
  borderBottom: '1px solid rgba(255,255,255,0.06)',
  transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: 'transparent',
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  '& .MuiListItemText-primary': {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'inherit',
  },
  '& .MuiSvgIcon-root': {
    color: 'rgba(255,255,255,0.72)',
  },
} as const;

const mobileSubItemSx = {
  ...mobileNavItemSx,
  pl: 3.25,
  py: 1.25,
  backgroundColor: 'rgba(255,255,255,0.025)',
  borderBottomColor: 'rgba(255,255,255,0.045)',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.075)',
    borderBottomColor: 'rgba(255,255,255,0.045)',
  },
} as const;

const Navbar: React.FC<NavbarProps> = ({
  logoSrc = aanseaaLogo,
  employeeLoginHref = '/employee-login',
}) => {
  const location = useLocation();
  const { mode, toggleTheme } = useThemeMode();
  const isHomePage = location.pathname === '/';
  const [hasScrolled, setHasScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCorporateOpen, setMobileCorporateOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  const [corporateAnchor, setCorporateAnchor] = useState<null | HTMLElement>(null);
  const [solutionsAnchor, setSolutionsAnchor] = useState<null | HTMLElement>(null);
  const [isPersistent, setIsPersistent] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleCloseMenus = useCallback(() => {
    clearCloseTimer();
    // Only schedule close if NOT in persistent (clicked) mode
    if (!isPersistent) {
      closeTimerRef.current = setTimeout(() => {
        setCorporateAnchor(null);
        setSolutionsAnchor(null);
      }, 120);
    }
  }, [clearCloseTimer, isPersistent]);

  const openCorporate = (anchorEl: HTMLElement) => {
    clearCloseTimer();
    setSolutionsAnchor(null);
    setCorporateAnchor(anchorEl);
  };

  const openSolutions = (anchorEl: HTMLElement) => {
    clearCloseTimer();
    setCorporateAnchor(null);
    setSolutionsAnchor(anchorEl);
  };

  const closeAllMenus = useCallback(() => {
    clearCloseTimer();
    setCorporateAnchor(null);
    setSolutionsAnchor(null);
    setIsPersistent(false);
  }, [clearCloseTimer]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Avoid running if scroll position hasn't changed
      if (currentScrollY === lastScrollY.current) {
        return;
      }

      if (currentScrollY >= 10) {
        const diff = currentScrollY - lastScrollY.current;
        // Scroll down threshold: 5px
        if (diff > 5) {
          // Close menus on scroll down
          closeAllMenus();
          setMobileOpen(false);
        }
      }

      lastScrollY.current = currentScrollY;
      setHasScrolled(currentScrollY > 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [closeAllMenus]);

  // Global click listener to close menus when clicking anywhere
  useEffect(() => {
    if (corporateAnchor || solutionsAnchor) {
      const handleGlobalClick = () => {
        closeAllMenus();
      };
      const timer = setTimeout(() => {
        window.addEventListener('click', handleGlobalClick);
      }, 0);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('click', handleGlobalClick);
      };
    }
  }, [corporateAnchor, solutionsAnchor]);

  const showNavbarBackground = isHomePage && hasScrolled;
  const glassCapsuleSx = {
    borderRadius: 2,
    border: '1px solid rgba(255,255,255,0.08)',
    backgroundColor: showNavbarBackground ? NAVBAR_GLASS_BACKGROUND : NAVBAR_GLASS_BACKGROUND_IDLE,
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    minHeight: 52,
  } as const;
  const desktopNavItemSx = {
    ...navLinkUnderlineSx,
    typography: 'body2',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'rgba(255,255,255,0.92) !important',
    lineHeight: 1.2,
    minHeight: 36,
    px: 0.75,
    py: 0,
  } as const;
  const colorModeLabel = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const ColorModeIcon = mode === 'dark' ? LightModeIcon : DarkModeIcon;
  const colorModeButtonSx = {
    width: 36,
    height: 36,
    color: (theme: any) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.85)' : 'rgba(255,255,255,0.9)',
    border: (theme: any) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.10)'}`,
    backgroundColor: (theme: any) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)',
    '&:hover': {
      backgroundColor: (theme: any) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.10)',
      boxShadow: 'none',
      transform: 'none',
    },
  };

  const renderDropdownTrigger = (
    group: NavDropdownGroup,
    anchor: HTMLElement | null,
    openFromHover: (anchorEl: HTMLElement) => void,
    which: 'corporate' | 'solutions',
  ) => {
    const menuOpen = Boolean(anchor);
    const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
      openFromHover(e.currentTarget);
    };

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation(); // Prevent global click from firing immediately
      if (menuOpen && isPersistent) {
        closeAllMenus();
      } else {
        setIsPersistent(true);
        openFromHover(e.currentTarget);
      }
    };

    return (
      <Box
        onMouseEnter={handleMouseEnter}
        onMouseLeave={scheduleCloseMenus}
        sx={{
          display: 'inline-flex',
          justifyContent: 'center',
          minWidth: 88,
        }}
      >
        <MuiLink
          component="button"
          type="button"
          variant="body2"
          id={`${which}-trigger`}
          aria-haspopup="true"
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? `${which}-menu` : undefined}
          onClick={handleClick}
          sx={{
            ...desktopNavItemSx,
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontFamily: 'inherit',
            fontSize: '0.875rem',
            fontWeight: 500,
            justifyContent: 'center',
            width: '100%',
            p: 0,
            m: 0,
          }}
        >
          {group.label}
          <KeyboardArrowDownIcon
            sx={{
              fontSize: 18,
              opacity: 0.85,
              transition: 'transform 0.2s ease',
              transform: menuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          />
        </MuiLink>
        <Menu
          id={`${which}-menu`}
          anchorEl={anchor}
          open={menuOpen}
          onClose={closeAllMenus}
          slotProps={{
            paper: {
              elevation: 0,
              sx: MENU_PAPER_SX,
            },
            list: {
              'aria-labelledby': `${which}-trigger`,
              autoFocus: false,
              dense: true,
            },
          }}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          transformOrigin={{ vertical: 'top', horizontal: 'center' }}
          disableAutoFocusItem
          transitionDuration={150}
          disableEnforceFocus
          disableAutoFocus
          disableRestoreFocus
          sx={{ pointerEvents: 'none' }}
        >
          <Box
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleCloseMenus}
            sx={{ pointerEvents: 'auto' }}
          >
            {group.items.map((item) => (
              <MenuItem
                key={item.path}
                component={Link}
                to={item.path}
                onClick={closeAllMenus}
              >
                {item.label}
              </MenuItem>
            ))}
          </Box>
        </Menu>
      </Box>
    );
  };

  const drawer = (
    <Box
      sx={{
        width: { xs: 292, sm: 328 },
        minHeight: '100%',
        position: 'relative',
        overflow: 'hidden',
        px: 0,
        pb: 0,
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(280px 220px at 18% 8%, rgba(124,58,237,0.22), transparent 62%),
            radial-gradient(260px 220px at 100% 72%, rgba(79,70,229,0.14), transparent 62%),
            linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.012))
          `,
          pointerEvents: 'none',
        },
      }}
      role="presentation"
    >
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          px: 2,
          py: 1.8,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          backgroundColor: 'rgba(255,255,255,0.025)',
        }}
      >
        <Box
          component={Link}
          to="/"
          onClick={() => setMobileOpen(false)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            textDecoration: 'none',
            minWidth: 0,
          }}
        >
          <Box
            component="img"
            src={logoSrc}
            alt="Aanseaa Technologies"
            sx={{
              width: 132,
              height: 'auto',
              display: 'block',
              filter: 'brightness(0) saturate(100%) invert(26%) sepia(87%) saturate(1906%) hue-rotate(248deg) brightness(98%) contrast(98%)',
            }}
          />
        </Box>
        <IconButton
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          sx={{
            width: 36,
            height: 36,
            color: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(255,255,255,0.10)',
            backgroundColor: 'rgba(255,255,255,0.06)',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.10)',
            },
          }}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      <List component="nav" aria-label="Mobile navigation" sx={{ position: 'relative', zIndex: 1, px: 0, py: 0 }}>
        {NAV_SINGLE.map((item) => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            sx={mobileNavItemSx}
            onClick={() => setMobileOpen(false)}
          >
            <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
          </ListItemButton>
        ))}
        <ListItemButton
          onClick={() => setMobileCorporateOpen((v) => !v)}
          aria-expanded={mobileCorporateOpen}
          sx={{
            ...mobileNavItemSx,
            backgroundColor: mobileCorporateOpen ? 'rgba(255,255,255,0.07)' : 'transparent',
            boxShadow: mobileCorporateOpen ? 'inset 3px 0 0 rgba(167,139,250,0.75)' : 'none',
          }}
        >
          <ListItemText primary={NAV_CORPORATE.label} slotProps={{ primary: { variant: 'body2' } }} />
          {mobileCorporateOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={mobileCorporateOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ py: 0 }}>
            {NAV_CORPORATE.items.map((item) => (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                sx={mobileSubItemSx}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
        <ListItemButton
          onClick={() => setMobileSolutionsOpen((v) => !v)}
          aria-expanded={mobileSolutionsOpen}
          sx={{
            ...mobileNavItemSx,
            backgroundColor: mobileSolutionsOpen ? 'rgba(255,255,255,0.07)' : 'transparent',
            boxShadow: mobileSolutionsOpen ? 'inset 3px 0 0 rgba(167,139,250,0.75)' : 'none',
          }}
        >
          <ListItemText primary={NAV_SOLUTIONS.label} slotProps={{ primary: { variant: 'body2' } }} />
          {mobileSolutionsOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={mobileSolutionsOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ py: 0 }}>
            {NAV_SOLUTIONS.items.map((item) => (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                sx={mobileSubItemSx}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </List>
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          mt: 0,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.4,
          borderTop: '1px solid rgba(255,255,255,0.08)',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.015))',
        }}
      >
        <MuiLink
          {...(isExternalHref(employeeLoginHref)
            ? { href: employeeLoginHref, target: '_blank', rel: 'noopener noreferrer' }
            : { component: Link, to: employeeLoginHref })}
          underline="none"
          variant="body2"
          onClick={() => setMobileOpen(false)}
          sx={{
            color: 'rgba(255,255,255,0.72)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            px: 1,
            '&:hover': { color: 'rgba(255,255,255,0.92)' },
          }}
        >
          Sign in
        </MuiLink>
        <Button
          component={Link}
          to="/contact"
          variant="outlined"
          fullWidth
          onClick={() => setMobileOpen(false)}
          sx={{
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            color: '#0C0C0C',
            borderColor: '#FFFFFF',
            textTransform: 'none',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: '#F2F2F2',
              borderColor: '#F2F2F2',
            },
          }}
        >
          Talk to us
        </Button>
      </Box>
    </Box>
  );

  return (
    <AppBar
      component={motion.header}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      position="fixed"
      elevation={0}
      sx={{
        backgroundImage: 'none',
        backgroundColor: showNavbarBackground ? 'rgba(0, 0, 0, 0.92)' : 'transparent !important',
        borderBottom: showNavbarBackground ? '1px solid rgba(255,255,255,0.08)' : 'none',
        backdropFilter: showNavbarBackground ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: showNavbarBackground ? 'blur(16px)' : 'none',
        boxShadow: 'none',
        top: { xs: 4, md: 6 },
        transition:
          'background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        '& .MuiLink-root:not(.MuiButton-root)': {
          color: 'rgba(255,255,255,0.92) !important',
        },
        '& .MuiLink-root:not(.MuiButton-root):hover': {
          color: '#FFFFFF !important',
        },
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: { xs: 58, md: 66 },
          px: { xs: 1.5, md: 3 },
          gap: { xs: 1, md: 2 },
        }}
      >
        <Box
          sx={{
            display: { xs: 'none', md: 'inline-flex' },
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={logoSrc}
              alt="Aanseaa Technologies"
              sx={{
                width: 180,
                height: 'auto',
                display: 'block',
                filter: 'brightness(0) saturate(100%) invert(26%) sepia(87%) saturate(1906%) hue-rotate(248deg) brightness(98%) contrast(98%)',
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            ...glassCapsuleSx,
            display: { xs: 'none', md: 'inline-flex' },
            alignItems: 'center',
            gap: 1.25,
            ml: 'auto',
            pl: 1.75,
            pr: 1.25,
            py: 1,
          }}
        >
          <Box
            ref={navRef}
            component="nav"
            aria-label="Primary"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              flexWrap: 'nowrap',
            }}
          >
            {NAV_SINGLE.map((item) => (
              <MuiLink
                key={item.path}
                component={Link}
                to={item.path}
                underline="none"
                sx={{
                  ...desktopNavItemSx,
                  py: 1,
                }}
              >
                {item.label}
              </MuiLink>
            ))}
            {renderDropdownTrigger(
              NAV_CORPORATE,
              corporateAnchor,
              openCorporate,
              'corporate',
            )}
            {renderDropdownTrigger(
              NAV_SOLUTIONS,
              solutionsAnchor,
              openSolutions,
              'solutions',
            )}
          </Box>
          <MuiLink
            {...(isExternalHref(employeeLoginHref)
              ? { href: employeeLoginHref, target: '_blank', rel: 'noopener noreferrer' }
              : { component: Link, to: employeeLoginHref })}
            underline="none"
            sx={{
              ...desktopNavItemSx,
            }}
          >
            Sign in
          </MuiLink>
          <Tooltip title={colorModeLabel}>
            <IconButton
              aria-label={colorModeLabel}
              onClick={toggleTheme}
              sx={colorModeButtonSx}
            >
              <ColorModeIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
          <Button
            component={Link}
            to="/contact"
            size="small"
            sx={{
              borderRadius: 999,
              px: 2.25,
              py: 1,
              height: 36,
              minWidth: 0,
              backgroundColor: '#FFFFFF',
              color: '#0C0C0C',
              fontSize: '0.875rem',
              fontWeight: 500,
              lineHeight: 1.2,
              '&:hover': {
                backgroundColor: '#F2F2F2',
              },
            }}
          >
            Talk to us
          </Button>
        </Box>

        <Box
          sx={{
            display: { xs: 'inline-flex', md: 'none' },
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <Box
              component="img"
              src={logoSrc}
              alt="Aanseaa Technologies"
              sx={{
                width: 120,
                height: 'auto',
                display: 'block',
                filter: 'brightness(0) saturate(100%) invert(26%) sepia(87%) saturate(1906%) hue-rotate(248deg) brightness(98%) contrast(98%)',
              }}
            />
          </Box>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              aria-label={colorModeLabel}
              onClick={toggleTheme}
              sx={colorModeButtonSx}
            >
              <ColorModeIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton
              color="inherit"
              aria-label="Open navigation menu"
              edge="end"
              onClick={() => setMobileOpen(true)}
              sx={{
                width: 36,
                height: 36,
                color: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.85)' : 'rgba(255,255,255,0.9)',
                border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.10)'}`,
                backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)',
                '&:hover': {
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.10)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'none',
          }}
        >
          {NAV_SINGLE.map((item) => (
            <MuiLink
              key={item.path}
              component={Link}
              to={item.path}
              variant="body2"
              underline="none"
              sx={navLinkUnderlineSx}
            >
              {item.label}
            </MuiLink>
          ))}
        </Box>
      </Toolbar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              mb: 1,
              mr: 1,
              height: 'calc(100% - 16px)',
              borderRadius: 2.5,
              overflow: 'hidden',
              filter: 'drop-shadow(0px 18px 44px rgba(0,0,0,0.55))',
              backgroundColor: 'rgba(20, 26, 33, 0.68)',
              backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))',
              backdropFilter: 'blur(22px) saturate(135%)',
              WebkitBackdropFilter: 'blur(22px) saturate(135%)',
              border: '1px solid rgba(255,255,255,0.10)',
            },
          },
          backdrop: {
            sx: {
              backgroundColor: 'rgba(0,0,0,0.34)',
              backdropFilter: 'blur(7px)',
              WebkitBackdropFilter: 'blur(7px)',
            },
          },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;

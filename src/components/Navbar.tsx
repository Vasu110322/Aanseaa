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
} from '@mui/material';
import type { Theme } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import aanseaaLogo from '../assets/aanseaa-logo.png';

export interface NavbarProps {
  logoSrc?: string;
  /** Absolute or app-relative URL for the HR portal */
  hrPortalHref?: string;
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
];

const NAV_CORPORATE: NavDropdownGroup = {
  label: 'Company',
  items: [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Who We Are', path: '/about#who-we-are' },
    { label: 'Our Group Companies', path: '/about#our-group-companies' },
  ],
};

const NAV_SOLUTIONS: NavDropdownGroup = {
  label: 'Product',
  items: [
    { label: 'Products', path: '/products' },
    { label: 'Services', path: '/services' },
  ],
};

const MENU_PAPER_SX = {
  mt: 2.25,
  overflow: 'visible',
  filter: 'drop-shadow(0px 8px 24px rgba(0,0,0,0.45))',
  backgroundColor: 'rgba(20, 26, 33, 0.62)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 2,
  minWidth: 220,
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
  color: 'text.secondary',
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
    color: 'text.primary',
    '&::after': {
      transform: 'scaleX(1)',
    },
  },
};

const HOVER_CLOSE_MS = 120;

const Navbar: React.FC<NavbarProps> = ({
  logoSrc = aanseaaLogo,
  hrPortalHref = '/hr-portal',
  employeeLoginHref = '/employee-login',
}) => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCorporateOpen, setMobileCorporateOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  const [corporateAnchor, setCorporateAnchor] = useState<null | HTMLElement>(null);
  const [solutionsAnchor, setSolutionsAnchor] = useState<null | HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleCloseMenus = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setCorporateAnchor(null);
      setSolutionsAnchor(null);
    }, HOVER_CLOSE_MS);
  }, [clearCloseTimer]);

  const openCorporate = (el: HTMLElement) => {
    clearCloseTimer();
    setSolutionsAnchor(null);
    setCorporateAnchor(el);
  };

  const openSolutions = (el: HTMLElement) => {
    clearCloseTimer();
    setCorporateAnchor(null);
    setSolutionsAnchor(el);
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent, open: (el: HTMLElement) => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open(e.currentTarget as HTMLElement);
    }
    if (e.key === 'Escape') {
      setCorporateAnchor(null);
      setSolutionsAnchor(null);
    }
  };

  const closeAllMenus = () => {
    setCorporateAnchor(null);
    setSolutionsAnchor(null);
  };

  useEffect(() => {
    if (!isHomePage) {
      setHasScrolled(false);
      return;
    }

    const onScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [isHomePage]);

  const showNavbarBackground = isHomePage && hasScrolled;
  const glassCapsuleSx = {
    borderRadius: 2,
    border: '1px solid rgba(255,255,255,0.08)',
    backgroundColor: showNavbarBackground ? 'rgba(20, 26, 33, 0.62)' : 'rgba(20, 26, 33, 0.5)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    minHeight: 52,
  } as const;
  const desktopNavItemSx = {
    ...navLinkUnderlineSx,
    typography: 'body2',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'rgba(255,255,255,0.92)',
    lineHeight: 1.2,
    py: 1,
  } as const;

  const renderDropdownTrigger = (
    group: NavDropdownGroup,
    anchor: HTMLElement | null,
    setAnchor: (v: null | HTMLElement) => void,
    openFromHover: (el: HTMLElement) => void,
    which: 'corporate' | 'solutions',
  ) => {
    const menuOpen = Boolean(anchor);
    return (
      <Box
        onMouseEnter={(e) => openFromHover(e.currentTarget as HTMLElement)}
        onMouseLeave={scheduleCloseMenus}
        sx={{ display: 'inline-flex' }}
      >
        <MuiLink
          component="button"
          type="button"
          variant="body2"
          id={`${which}-trigger`}
          aria-haspopup="true"
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? `${which}-menu` : undefined}
          onClick={(e) => {
            menuOpen ? setAnchor(null) : openFromHover(e.currentTarget as HTMLElement);
          }}
          onKeyDown={(e) => handleDropdownKeyDown(e, openFromHover)}
          sx={{
            ...desktopNavItemSx,
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            font: 'inherit',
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
          onClose={() => setAnchor(null)}
          slotProps={{
            paper: {
              elevation: 0,
              sx: MENU_PAPER_SX,
            },
            list: {
              onMouseEnter: clearCloseTimer,
              onMouseLeave: scheduleCloseMenus,
              'aria-labelledby': `${which}-trigger`,
              autoFocus: false,
              dense: true,
            },
          }}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          disableAutoFocusItem
          transitionDuration={150}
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
        </Menu>
      </Box>
    );
  };

  const drawer = (
    <Box sx={{ width: 280, pt: 2, pb: 4, px: 1 }} role="presentation">
      <List component="nav" aria-label="Mobile navigation">
        {NAV_SINGLE.map((item) => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            onClick={() => setMobileOpen(false)}
          >
            <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
          </ListItemButton>
        ))}
        <ListItemButton onClick={() => setMobileCorporateOpen((v) => !v)} aria-expanded={mobileCorporateOpen}>
          <ListItemText primary={NAV_CORPORATE.label} slotProps={{ primary: { variant: 'body2' } }} />
          {mobileCorporateOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={mobileCorporateOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {NAV_CORPORATE.items.map((item) => (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                sx={{ pl: 4 }}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
        <ListItemButton onClick={() => setMobileSolutionsOpen((v) => !v)} aria-expanded={mobileSolutionsOpen}>
          <ListItemText primary={NAV_SOLUTIONS.label} slotProps={{ primary: { variant: 'body2' } }} />
          {mobileSolutionsOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={mobileSolutionsOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {NAV_SOLUTIONS.items.map((item) => (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                sx={{ pl: 4 }}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </List>
      <Box sx={{ px: 2, pt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <MuiLink
          {...(isExternalHref(hrPortalHref)
            ? { href: hrPortalHref, target: '_blank', rel: 'noopener noreferrer' }
            : { component: Link, to: hrPortalHref })}
          underline="none"
          variant="body2"
          sx={{ ...navLinkUnderlineSx, color: 'text.secondary' }}
        >
          HR Portal
        </MuiLink>
        {isExternalHref(employeeLoginHref) ? (
          <Button
            href={employeeLoginHref}
            component="a"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            color="secondary"
            fullWidth
            onClick={() => setMobileOpen(false)}
            sx={{ borderRadius: 999 }}
          >
            Employee Login
          </Button>
        ) : (
          <Button
            component={Link}
            to={employeeLoginHref}
            variant="outlined"
            color="secondary"
            fullWidth
            onClick={() => setMobileOpen(false)}
            sx={{ borderRadius: 999 }}
          >
            Employee Login
          </Button>
        )}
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
        backgroundColor: (theme) =>
          showNavbarBackground ? `${theme.palette.background.default}EA` : 'transparent !important',
        borderBottom: (theme) => (showNavbarBackground ? `1px solid ${theme.palette.divider}` : 'none'),
        backdropFilter: showNavbarBackground ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: showNavbarBackground ? 'blur(16px)' : 'none',
        boxShadow: 'none',
        top: { xs: 6, md: 10 },
        transition:
          'background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: { xs: 64, md: 72 },
          px: { xs: 1.5, md: 3 },
          gap: { xs: 1, md: 2 },
        }}
      >
        <Box
          sx={{
            ...glassCapsuleSx,
            display: { xs: 'none', md: 'inline-flex' },
            alignItems: 'center',
            gap: 2.25,
            pl: 1.5,
            pr: 2.5,
            py: 1,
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
                width: 160,
                height: 'auto',
                display: 'block',
                mixBlendMode: 'screen',
              }}
            />
          </Box>

          <Box
            component="nav"
            aria-label="Primary"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2.5,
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
              setCorporateAnchor,
              openCorporate,
              'corporate',
            )}
            {renderDropdownTrigger(
              NAV_SOLUTIONS,
              solutionsAnchor,
              setSolutionsAnchor,
              openSolutions,
              'solutions',
            )}
          </Box>
        </Box>

        <Box
          sx={{
            ...glassCapsuleSx,
            display: { xs: 'none', md: 'inline-flex' },
            alignItems: 'center',
            gap: 0.75,
            pl: 1.25,
            pr: 1.25,
            py: 1,
          }}
        >
          <MuiLink
            {...(isExternalHref(hrPortalHref)
              ? { href: hrPortalHref, target: '_blank', rel: 'noopener noreferrer' }
              : { component: Link, to: hrPortalHref })}
            underline="none"
            sx={{
              ...desktopNavItemSx,
              px: 1.5,
            }}
          >
            Sign in
          </MuiLink>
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
              }}
            />
          </Box>
          <IconButton
            color="inherit"
            aria-label="Open navigation menu"
            edge="end"
            onClick={() => setMobileOpen(true)}
            sx={{ color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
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
              backgroundColor: (theme: Theme) => `${theme.palette.background.default}F2`,
              backdropFilter: 'blur(12px)',
              borderLeft: (theme: Theme) => `1px solid ${theme.palette.divider}`,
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

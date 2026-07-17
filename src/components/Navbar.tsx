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
  useTheme,
  Typography,
  SvgIcon,
} from '@mui/material';
import type { Theme, SvgIconProps } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import {
  Facebook as FacebookIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import aanseaaLogo from '../assets/aanseaa-logo.webp';
import { useThemeMode } from '../ThemeContext';
import TalkToUsDialog from './TalkToUsDialog';

const XIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </SvgIcon>
);

const AIChatIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path
      d="M 13 6 H 17 A 3 3 0 0 1 20 9 V 15 A 3 3 0 0 1 17 18 H 13 L 11 21 L 9 18 H 7 A 3 3 0 0 1 4 15 V 10 A 3 3 0 0 1 7 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path d="M 10 7.5 Q 10 11 13.5 11 Q 10 11 10 14.5 Q 10 11 6.5 11 Q 10 11 10 7.5 Z" fill="currentColor" />
    <path d="M 15 3.5 Q 15 5.5 17 5.5 Q 15 5.5 15 7.5 Q 15 5.5 13 5.5 Q 15 5.5 15 3.5 Z" fill="currentColor" />
    <path d="M 11 1.5 Q 11 2.7 12.2 2.7 Q 11 2.7 11 3.9 Q 11 2.7 9.8 2.7 Q 11 2.7 11 1.5 Z" fill="currentColor" />
  </SvgIcon>
);

const FONT = '"Plus Jakarta Sans", sans-serif';

export interface NavbarProps {
  logoSrc?: string;
  /** Absolute or app-relative URL for employee login */
  employeeLoginHref?: string;
  onChatToggle?: () => void;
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
  label: 'Solutions',
  items: [
    { label: 'Products', path: '/products' },
    { label: 'Services', path: '/services' },
  ],
};

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

const getMenuPaperSx = (theme: Theme, hasScrolled: boolean) => {
  const isLight = theme.palette.mode === 'light';

  const bgColor = isLight
    ? (hasScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)')
    : (hasScrolled ? 'rgba(13, 17, 23, 0.95)' : 'rgba(22, 27, 34, 0.85)');

  const borderColor = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)';
  const textColor = isLight ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.92)';
  const hoverBgColor = isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.08)';
  const hoverTextColor = isLight ? '#0063A6' : '#66B6E5';

  return {
    mt: 1.6,
    overflow: 'visible',
    filter: isLight ? 'drop-shadow(0px 8px 24px rgba(0,0,0,0.08))' : 'drop-shadow(0px 8px 24px rgba(0,0,0,0.45))',
    backgroundColor: `${bgColor} !important`,
    backgroundImage: 'none !important',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: `1px solid ${borderColor}`,
    borderRadius: 2,
    width: 208,
    '& .MuiMenuItem-root': {
      typography: 'body2',
      py: 1.25,
      px: 2,
      color: `${textColor} !important`,
      transition: 'background-color 0.2s ease, color 0.2s ease',
      '&:hover': {
        backgroundColor: hoverBgColor,
        color: `${hoverTextColor} !important`,
      },
    },
  };
};

const getMobileNavItemSx = (theme: Theme, isOpen = false) => {
  const isLight = theme.palette.mode === 'light';
  const textColor = isLight ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.92)';
  const borderColor = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)';
  const hoverBgColor = isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.08)';
  const activeBgColor = isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.07)';
  const activeBorderColor = isLight ? 'rgba(0, 124, 196, 0.75)' : 'rgba(102, 182, 229, 0.75)';

  return {
    mx: 0,
    my: 0,
    px: 2.25,
    py: 1.45,
    borderRadius: 0,
    color: textColor,
    border: '1px solid transparent',
    borderBottom: `1px solid ${borderColor}`,
    transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
    backgroundColor: isOpen ? activeBgColor : 'transparent',
    boxShadow: isOpen ? `inset 3px 0 0 ${activeBorderColor}` : 'none',
    '&:hover': {
      backgroundColor: hoverBgColor,
      borderColor: 'transparent',
      borderBottomColor: borderColor,
    },
    '& .MuiListItemText-primary': {
      fontSize: '0.875rem',
      fontWeight: 500,
      color: 'inherit',
    },
    '& .MuiSvgIcon-root': {
      color: isLight ? 'rgba(0, 0, 0, 0.54)' : 'rgba(255, 255, 255, 0.72)',
    },
  };
};

const getMobileSubItemSx = (theme: Theme) => {
  const isLight = theme.palette.mode === 'light';
  const base = getMobileNavItemSx(theme);
  return {
    ...base,
    pl: 3.25,
    py: 1.25,
    backgroundColor: isLight ? 'rgba(0,0,0,0.01)' : 'rgba(255,255,255,0.025)',
    borderBottomColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.045)',
    '&:hover': {
      backgroundColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.075)',
      borderBottomColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.045)',
    },
  };
};

const Navbar: React.FC<NavbarProps> = ({
  logoSrc = aanseaaLogo,
  employeeLoginHref = 'https://payroll.razorpay.com/login?redirect=%2Fdashboard',
  onChatToggle,
}) => {
  const location = useLocation();
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeMode();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const corporatePages = ['/about', '/careers', '/contact'];
  const solutionsPages = ['/products', '/services'];
  const [mobileCorporateOpen, setMobileCorporateOpen] = useState(() =>
    corporatePages.includes(location.pathname)
  );
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(() =>
    solutionsPages.includes(location.pathname)
  );
  const [isTalkToUsOpen, setIsTalkToUsOpen] = useState(false);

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

  // Reset visibility and scroll state on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      setHasScrolled(false);
    }, 0);
    lastScrollY.current = 0;
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = (event?: Event) => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        ticking = false;

        const target = event?.target;
        let currentScrollY: number;

        if (!target || target === document || target === window.document) {
          currentScrollY = window.scrollY;
        } else if (target instanceof HTMLElement) {
          // Ignore scroll events originating from inside drawers, popovers, or dialogs (e.g. mobile drawer menu)
          if (
            target.closest('.MuiDrawer-root') ||
            target.closest('.MuiPopover-root') ||
            target.closest('.MuiDialog-root')
          ) {
            return;
          }
          // Only track scroll containers that have significant height (like the services content container)
          if (target.clientHeight < 300) {
            return;
          }
          currentScrollY = target.scrollTop;
        } else {
          return;
        }

        // Avoid running if scroll position hasn't changed
        if (currentScrollY === lastScrollY.current) {
          return;
        }

        if (Reflect.get(window, 'isProgrammaticScroll')) {
          const scrolled = currentScrollY > 0;
          setHasScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          setVisible(false);
          lastScrollY.current = currentScrollY;
          return;
        }

        if (currentScrollY < 10) {
          // Always show header at the very top
          setVisible((prev) => (prev !== true ? true : prev));
          lastScrollY.current = currentScrollY;
        } else {
          const diff = currentScrollY - lastScrollY.current;
          // Accumulate scroll distance and trigger based on standard intent thresholds (e.g. 35px)
          if (diff > 35) {
            // Close menus on scroll down
            closeAllMenus();
            setMobileOpen((prev) => (prev !== false ? false : prev));

            // Hide header on scroll down if we have scrolled past a threshold
            if (currentScrollY > 120) {
              setVisible((prev) => (prev !== false ? false : prev));
            }
            lastScrollY.current = currentScrollY;
          } else if (diff < -35) {
            // Show header on scroll up
            setVisible((prev) => (prev !== true ? true : prev));
            lastScrollY.current = currentScrollY;
          }
        }

        const scrolled = currentScrollY > 0;
        setHasScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true });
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
  }, [corporateAnchor, solutionsAnchor, closeAllMenus]);

  const showNavbarBackground = hasScrolled;
  const isLight = theme.palette.mode === 'light';

  const normalColor = isLight ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.85)';
  const hoverColor = isLight ? '#0063A6' : '#66B6E5';

  const desktopNavItemSx = {
    position: 'relative' as const,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 0.5,
    typography: 'body2',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: `${normalColor} !important`,
    lineHeight: 1.2,
    minHeight: 36,
    px: 2,
    py: 0.8,
    borderRadius: '999px',
    textDecoration: 'none',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    fontFamily: 'inherit',
    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
    '&:hover': {
      color: `${isLight ? '#0063A6' : '#66B6E5'} !important`,
      backgroundColor: isLight ? 'rgba(0, 124, 196, 0.06)' : 'rgba(102, 182, 229, 0.06)',
      transform: 'translateY(-1px)',
    },
    '&:active': {
      transform: 'translateY(0)',
    }
  };

  const colorModeLabel = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const ColorModeIcon = mode === 'dark' ? LightModeIcon : DarkModeIcon;
  const colorModeButtonSx = {
    width: 36,
    height: 36,
    color: (theme: Theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.85)' : 'rgba(255,255,255,0.9)',
    border: (theme: Theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.10)'}`,
    backgroundColor: (theme: Theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    '&:hover': {
      backgroundColor: (theme: Theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.10)',
      transform: 'scale(1.08) rotate(15deg)',
    },
  };

  const chatbotButtonSx = {
    width: 36,
    height: 36,
    color: (theme: Theme) => theme.palette.mode === 'light' ? '#007CC4' : '#66B6E5',
    border: '1.5px solid transparent',
    background: (theme: Theme) => {
      const isLight = theme.palette.mode === 'light';
      const innerColor = isLight ? '#F4FAFE' : '#121216';
      return `linear-gradient(${innerColor}, ${innerColor}) padding-box, 
              linear-gradient(90deg, #007CC4, #EC4899, #3B82F6, #10B981, #007CC4) border-box`;
    },
    backgroundSize: '100% 100%, 300% 100%',
    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
    animation: 'rainbowBorder 4s infinite linear',
    '@keyframes rainbowBorder': {
      '0%': {
        backgroundPosition: '0% 0%, 0% 50%',
        boxShadow: (theme: Theme) => theme.palette.mode === 'light'
          ? '0 0 8px rgba(0, 124, 196, 0.25)'
          : '0 0 8px rgba(102, 182, 229, 0.2)',
      },
      '50%': {
        backgroundPosition: '0% 0%, 100% 50%',
        boxShadow: (theme: Theme) => theme.palette.mode === 'light'
          ? '0 0 14px rgba(236, 72, 153, 0.3)'
          : '0 0 14px rgba(236, 72, 153, 0.25)',
      },
      '100%': {
        backgroundPosition: '0% 0%, 0% 50%',
        boxShadow: (theme: Theme) => theme.palette.mode === 'light'
          ? '0 0 8px rgba(0, 124, 196, 0.25)'
          : '0 0 8px rgba(102, 182, 229, 0.2)',
      },
    },
    '&:hover': {
      background: (theme: Theme) => {
        const isLight = theme.palette.mode === 'light';
        const innerColor = isLight ? '#E6F4FC' : '#0A131F';
        return `linear-gradient(${innerColor}, ${innerColor}) padding-box, 
                linear-gradient(90deg, #007CC4, #EC4899, #3B82F6, #10B981, #007CC4) border-box`;
      },
      transform: 'scale(1.1) translateY(-1px)',
      boxShadow: (theme: Theme) => theme.palette.mode === 'light'
        ? '0 6px 20px rgba(0, 124, 196, 0.45)'
        : '0 6px 20px rgba(102, 182, 229, 0.45)',
    },
    '& .MuiSvgIcon-root': {
      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      animation: 'breath 3s infinite ease-in-out',
      '@keyframes breath': {
        '0%, 100%': { transform: 'scale(1)', opacity: 0.8 },
        '50%': { transform: 'scale(1.12)', opacity: 1 },
      },
    },
    '&:hover .MuiSvgIcon-root': {
      animation: 'none',
      transform: 'scale(1.1) rotate(15deg)',
    },
  };

  const renderDropdownTrigger = (
    group: NavDropdownGroup,
    anchor: HTMLElement | null,
    openFromHover: (anchorEl: HTMLElement) => void,
    which: 'corporate' | 'solutions',
    isActive: boolean,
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
            backgroundColor: (menuOpen || isActive)
              ? (isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(102, 182, 229, 0.08)')
              : 'transparent',
            color: (menuOpen || isActive)
              ? `${isLight ? '#0063A6' : '#66B6E5'} !important`
              : `${normalColor} !important`,
            justifyContent: 'center',
            width: '100%',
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
              sx: getMenuPaperSx(theme, hasScrolled),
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
            {group.items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <MenuItem
                  key={item.path}
                  component={Link}
                  to={item.path}
                  onClick={closeAllMenus}
                  selected={isActive}
                >
                  {item.label}
                </MenuItem>
              );
            })}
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
        overflowY: 'auto',
        px: 0,
        pb: 0,
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: (theme) => theme.palette.mode === 'light'
            ? `
              radial-gradient(280px 220px at 18% 8%, rgba(0, 124, 196,0.12), transparent 62%),
              radial-gradient(260px 220px at 100% 72%, rgba(102, 182, 229,0.08), transparent 62%),
              linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.005))
            `
            : `
              radial-gradient(280px 220px at 18% 8%, rgba(0, 124, 196,0.22), transparent 62%),
              radial-gradient(260px 220px at 100% 72%, rgba(102, 182, 229,0.14), transparent 62%),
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
          borderBottom: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
          backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.025)',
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
              width: 180,
              height: 'auto',
              display: 'block',
            }}
          />
        </Box>
        <IconButton
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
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
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      <List component="nav" aria-label="Mobile navigation" sx={{ position: 'relative', zIndex: 1, px: 0, py: 0 }}>
        {NAV_SINGLE.map((item) => {
          const isCurrentPage = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              sx={{
                ...getMobileNavItemSx(theme),
                ...(isCurrentPage && {
                  background: isLight
                    ? 'linear-gradient(90deg, rgba(0, 99, 166,0.13) 0%, rgba(0, 124, 196,0.06) 60%, transparent 100%)'
                    : 'linear-gradient(90deg, rgba(102, 182, 229,0.18) 0%, rgba(0, 124, 196,0.08) 60%, transparent 100%)',
                  boxShadow: isLight
                    ? 'inset 4px 0 0 #007CC4, inset 0 0 0 1px rgba(0, 124, 196,0.10)'
                    : 'inset 4px 0 0 #66B6E5, inset 0 0 0 1px rgba(102, 182, 229,0.12)',
                  animation: 'mobileActiveGlow 2.5s ease-in-out infinite',
                  '@keyframes mobileActiveGlow': {
                    '0%, 100%': { boxShadow: isLight ? 'inset 4px 0 0 #007CC4, inset 0 0 0 1px rgba(0, 124, 196,0.10)' : 'inset 4px 0 0 #66B6E5, inset 0 0 0 1px rgba(102, 182, 229,0.12)' },
                    '50%': { boxShadow: isLight ? 'inset 4px 0 0 #007CC4, 4px 0 18px rgba(0, 124, 196,0.25)' : 'inset 4px 0 0 #66B6E5, 4px 0 18px rgba(102, 182, 229,0.30)' },
                  },
                  '& .MuiListItemText-primary': {
                    color: isLight ? '#0063A6' : '#66B6E5',
                    fontWeight: 700,
                    letterSpacing: '0.01em',
                  },
                }),
              }}
              onClick={() => setMobileOpen(false)}
            >
              <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
              {isCurrentPage && (
                <Box sx={{
                  width: 7, height: 7, borderRadius: '50%', flexShrink: 0, ml: 'auto', mr: '8.5px',
                  background: isLight ? '#007CC4' : '#66B6E5',
                  boxShadow: isLight ? '0 0 8px rgba(0, 124, 196,0.8)' : '0 0 8px rgba(102, 182, 229,0.8)',
                  animation: 'dotPulse 2s ease-in-out infinite',
                  '@keyframes dotPulse': {
                    '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                    '50%': { opacity: 0.6, transform: 'scale(1.4)' },
                  },
                }} />
              )}
            </ListItemButton>
          );
        })}
        <ListItemButton
          onClick={() => setMobileCorporateOpen((v) => !v)}
          aria-expanded={mobileCorporateOpen}
          sx={{
            ...getMobileNavItemSx(theme, mobileCorporateOpen),
            ...(corporatePages.includes(location.pathname) && !mobileCorporateOpen && {
              background: isLight
                ? 'linear-gradient(90deg, rgba(0, 99, 166,0.08) 0%, transparent 100%)'
                : 'linear-gradient(90deg, rgba(102, 182, 229,0.10) 0%, transparent 100%)',
              boxShadow: isLight ? 'inset 4px 0 0 rgba(0, 124, 196,0.6)' : 'inset 4px 0 0 rgba(102, 182, 229,0.7)',
              '& .MuiListItemText-primary': { color: isLight ? '#0063A6' : '#66B6E5', fontWeight: 700 },
            }),
          }}
        >
          <ListItemText primary={NAV_CORPORATE.label} slotProps={{ primary: { variant: 'body2' } }} />
          {corporatePages.includes(location.pathname) && !mobileCorporateOpen && (
            <Box sx={{
              width: 6, height: 6, borderRadius: '50%', mr: 0.75,
              background: isLight ? '#007CC4' : '#66B6E5',
              boxShadow: isLight ? '0 0 6px rgba(0, 124, 196,0.8)' : '0 0 6px rgba(102, 182, 229,0.8)',
              animation: 'dotPulse 2s ease-in-out infinite',
            }} />
          )}
          {mobileCorporateOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={mobileCorporateOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ py: 0 }}>
            {NAV_CORPORATE.items.map((item) => {
              const isCurrentPage = location.pathname === item.path;
              return (
                <ListItemButton
                  key={item.path}
                  component={Link}
                  to={item.path}
                  sx={{
                    ...getMobileSubItemSx(theme),
                    ...(isCurrentPage && {
                      background: isLight
                        ? 'linear-gradient(90deg, rgba(0, 99, 166,0.14) 0%, rgba(0, 124, 196,0.06) 60%, transparent 100%)'
                        : 'linear-gradient(90deg, rgba(102, 182, 229,0.20) 0%, rgba(0, 124, 196,0.08) 60%, transparent 100%)',
                      boxShadow: isLight
                        ? 'inset 4px 0 0 #007CC4, inset 0 0 0 1px rgba(0, 124, 196,0.08)'
                        : 'inset 4px 0 0 #66B6E5, inset 0 0 0 1px rgba(102, 182, 229,0.10)',
                      animation: 'mobileActiveGlow 2.5s ease-in-out infinite',
                      '& .MuiListItemText-primary': {
                        color: isLight ? '#0063A6' : '#66B6E5',
                        fontWeight: 700,
                      },
                    }),
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
                  {isCurrentPage && (
                    <Box sx={{
                      width: 7, height: 7, borderRadius: '50%', flexShrink: 0, ml: 'auto', mr: '8.5px',
                      background: isLight ? '#007CC4' : '#66B6E5',
                      boxShadow: isLight ? '0 0 8px rgba(0, 124, 196,0.8)' : '0 0 8px rgba(102, 182, 229,0.8)',
                      animation: 'dotPulse 2s ease-in-out infinite',
                    }} />
                  )}
                </ListItemButton>
              );
            })}
          </List>
        </Collapse>
        <ListItemButton
          onClick={() => setMobileSolutionsOpen((v) => !v)}
          aria-expanded={mobileSolutionsOpen}
          sx={{
            ...getMobileNavItemSx(theme, mobileSolutionsOpen),
            ...(solutionsPages.includes(location.pathname) && !mobileSolutionsOpen && {
              background: isLight
                ? 'linear-gradient(90deg, rgba(0, 99, 166,0.08) 0%, transparent 100%)'
                : 'linear-gradient(90deg, rgba(102, 182, 229,0.10) 0%, transparent 100%)',
              boxShadow: isLight ? 'inset 4px 0 0 rgba(0, 124, 196,0.6)' : 'inset 4px 0 0 rgba(102, 182, 229,0.7)',
              '& .MuiListItemText-primary': { color: isLight ? '#0063A6' : '#66B6E5', fontWeight: 700 },
            }),
          }}
        >
          <ListItemText primary={NAV_SOLUTIONS.label} slotProps={{ primary: { variant: 'body2' } }} />
          {solutionsPages.includes(location.pathname) && !mobileSolutionsOpen && (
            <Box sx={{
              width: 6, height: 6, borderRadius: '50%', mr: 0.75,
              background: isLight ? '#007CC4' : '#66B6E5',
              boxShadow: isLight ? '0 0 6px rgba(0, 124, 196,0.8)' : '0 0 6px rgba(102, 182, 229,0.8)',
              animation: 'dotPulse 2s ease-in-out infinite',
            }} />
          )}
          {mobileSolutionsOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={mobileSolutionsOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ py: 0 }}>
            {NAV_SOLUTIONS.items.map((item) => {
              const isCurrentPage = location.pathname === item.path;
              return (
                <ListItemButton
                  key={item.path}
                  component={Link}
                  to={item.path}
                  sx={{
                    ...getMobileSubItemSx(theme),
                    ...(isCurrentPage && {
                      background: isLight
                        ? 'linear-gradient(90deg, rgba(0, 99, 166,0.14) 0%, rgba(0, 124, 196,0.06) 60%, transparent 100%)'
                        : 'linear-gradient(90deg, rgba(102, 182, 229,0.20) 0%, rgba(0, 124, 196,0.08) 60%, transparent 100%)',
                      boxShadow: isLight
                        ? 'inset 4px 0 0 #007CC4, inset 0 0 0 1px rgba(0, 124, 196,0.08)'
                        : 'inset 4px 0 0 #66B6E5, inset 0 0 0 1px rgba(102, 182, 229,0.10)',
                      animation: 'mobileActiveGlow 2.5s ease-in-out infinite',
                      '& .MuiListItemText-primary': {
                        color: isLight ? '#0063A6' : '#66B6E5',
                        fontWeight: 700,
                      },
                    }),
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  <ListItemText primary={item.label} slotProps={{ primary: { variant: 'body2' } }} />
                  {isCurrentPage && (
                    <Box sx={{
                      width: 7, height: 7, borderRadius: '50%', flexShrink: 0, ml: 'auto', mr: '8.5px',
                      background: isLight ? '#007CC4' : '#66B6E5',
                      boxShadow: isLight ? '0 0 8px rgba(0, 124, 196,0.8)' : '0 0 8px rgba(102, 182, 229,0.8)',
                      animation: 'dotPulse 2s ease-in-out infinite',
                    }} />
                  )}
                </ListItemButton>
              );
            })}
          </List>
        </Collapse>
        <ListItemButton
          onClick={() => {
            setMobileOpen(false);
            if (onChatToggle) onChatToggle();
          }}
          sx={getMobileNavItemSx(theme)}
        >
          <ListItemText primary="AI Assistant" slotProps={{ primary: { variant: 'body2' } }} />
          <AIChatIcon sx={{ fontSize: 18, color: isLight ? '#007CC4' : '#66B6E5' }} />
        </ListItemButton>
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
          borderTop: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
          background: (theme) => theme.palette.mode === 'light'
            ? 'linear-gradient(180deg, rgba(0,0,0,0.015), rgba(0,0,0,0.005))'
            : 'linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.015))',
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
            color: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.65)' : 'rgba(255,255,255,0.72)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            px: 1,
            '&:hover': { color: (theme) => theme.palette.mode === 'light' ? '#000000' : 'rgba(255,255,255,0.92)' },
          }}
        >
          Employee Login
        </MuiLink>
      </Box>

      {/* Contact Info Section */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.2,
          borderTop: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
          background: (theme) => theme.palette.mode === 'light'
            ? 'linear-gradient(180deg, rgba(0,0,0,0.01), rgba(0,0,0,0.002))'
            : 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.005))',
        }}
      >
        <Typography
          sx={{
            fontFamily: FONT,
            fontSize: '0.95rem',
            fontWeight: 700,
            color: 'text.primary',
            letterSpacing: '-0.01em',
          }}
        >
          Contact Info
        </Typography>

        {/* Bangalore */}
        <Box>
          <Typography
            sx={{
              fontFamily: FONT,
              fontSize: '0.72rem',
              fontWeight: 700,
              color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 0.5,
            }}
          >
            INDIA (Bangalore)
          </Typography>
          <Typography
            sx={{
              fontFamily: FONT,
              fontSize: '0.8rem',
              color: 'text.secondary',
              lineHeight: 1.5,
            }}
          >
            677, 1st floor, 27th Main 13th cross,,
            <br />
            HSR Layout, 1 sector, Bangalore,
            <br />
            Karnataka - 560102, India.
          </Typography>
        </Box>

        {/* Coimbatore */}
        <Box>
          <Typography
            sx={{
              fontFamily: FONT,
              fontSize: '0.72rem',
              fontWeight: 700,
              color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 0.5,
            }}
          >
            INDIA (Coimbatore)
          </Typography>
          <Typography
            sx={{
              fontFamily: FONT,
              fontSize: '0.8rem',
              color: 'text.secondary',
              lineHeight: 1.5,
            }}
          >
            Udumalai-Tiruppur Salai East Side,
            <br />
            Kottamangalam, Udumalpet - 642201,
            <br />
            Tiruppur District, Tamil Nadu, India.
          </Typography>
        </Box>

        {/* USA */}
        <Box>
          <Typography
            sx={{
              fontFamily: FONT,
              fontSize: '0.72rem',
              fontWeight: 700,
              color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 0.5,
            }}
          >
            USA
          </Typography>
          <Typography
            sx={{
              fontFamily: FONT,
              fontSize: '0.8rem',
              color: 'text.secondary',
              lineHeight: 1.5,
            }}
          >
            885 Gold Hill Rd #3039 Fort Mill,
            <br />
            SC 29708, USA.
          </Typography>
        </Box>

        {/* Phone Links */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 0.5 }}>
          {[
            { href: 'tel:+919600474842', label: '+91- 96004 74842' },
            { href: 'tel:+919789598428', label: '+91- 97895 98428' },
            { href: 'tel:+16155022132', label: '+1(615)-502-2132' },
          ].map((phone) => (
            <MuiLink
              key={phone.label}
              href={phone.href}
              underline="none"
              sx={{
                fontFamily: FONT,
                fontSize: '0.82rem',
                fontWeight: 600,
                color: (theme) => theme.palette.mode === 'light' ? '#007CC4' : '#66B6E5',
                width: 'fit-content',
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#89CAF0',
                },
              }}
            >
              {phone.label}
            </MuiLink>
          ))}
        </Box>

        {/* Social Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.2, mt: 1 }}>
          {[
            { icon: <FacebookIcon sx={{ fontSize: 18 }} />, href: 'https://www.facebook.com/profile.php?id=61558237976865' },
            { icon: <XIcon sx={{ fontSize: 18 }} />, href: 'https://x.com/tech_aanseaa' },
            { icon: <LinkedInIcon sx={{ fontSize: 18 }} />, href: 'https://www.linkedin.com/company/aanseaa-technologies/posts/?feedView=all' },
            { icon: <InstagramIcon sx={{ fontSize: 18 }} />, href: 'https://www.instagram.com/tech_aanseaa/' },
          ].map((social, i) => (
            <IconButton
              key={i}
              component="a"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                p: 0,
                color: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.54)' : 'rgba(255, 255, 255, 0.7)',
                transition: 'all 0.25s',
                '&:hover': {
                  color: (theme) => theme.palette.mode === 'light' ? '#007CC4' : '#66B6E5',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              {social.icon}
            </IconButton>
          ))}
        </Box>
      </Box>
    </Box>
  );
  const isLightMode = theme.palette.mode === 'light';
  const scrolledBg = isLightMode ? 'rgba(255, 255, 255, 0.95)' : 'rgba(13, 17, 23, 0.94)';
  const idleBg = isLightMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(13, 17, 23, 0.4)';
  const scrolledBorder = isLightMode ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)';
  const idleBorder = isLightMode ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.04)';
  return (
    <AppBar
      component={motion.header}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: visible ? 0 : -90, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      position="fixed"
      elevation={0}
      sx={{
        backgroundImage: 'none',
        backgroundColor: showNavbarBackground ? scrolledBg : idleBg,
        borderBottom: `1px solid ${showNavbarBackground ? scrolledBorder : idleBorder}`,
        backdropFilter: showNavbarBackground ? 'blur(20px)' : 'blur(12px)',
        WebkitBackdropFilter: showNavbarBackground ? 'blur(20px)' : 'blur(12px)',
        boxShadow: 'none',
        top: 0,
        zIndex: 1200,
        transition:
          'background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        '& .MuiLink-root:not(.MuiButton-root)': {
          color: `${normalColor} !important`,
        },
        '& .MuiLink-root:not(.MuiButton-root):hover': {
          color: `${hoverColor} !important`,
        },
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: { xs: 60, md: 80 },
          px: { xs: 1.5, md: 3 },
          gap: { xs: 1, md: 2 },
          width: '100%',
          maxWidth: 1200,
          mx: 'auto',
        }}
      >
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            flex: 1,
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
                width: 245,
                height: 'auto',
                display: 'block',
              }}
            />
          </Box>
        </Box>

        <Box
          ref={navRef}
          component="nav"
          aria-label="Primary"
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 2.5,
            justifyContent: 'center',
          }}
        >
          {NAV_SINGLE.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <MuiLink
                key={item.path}
                component={Link}
                to={item.path}
                underline="none"
                sx={{
                  ...desktopNavItemSx,
                  backgroundColor: isActive
                    ? (isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(102, 182, 229, 0.08)')
                    : 'transparent',
                  color: isActive
                    ? `${isLight ? '#0063A6' : '#66B6E5'} !important`
                    : `${normalColor} !important`,
                }}
              >
                {item.label}
              </MuiLink>
            );
          })}
          {
            renderDropdownTrigger(
              NAV_CORPORATE,
              corporateAnchor,
              openCorporate, // eslint-disable-line react-hooks/refs
              'corporate',
              ['/about', '/careers', '/contact'].includes(location.pathname),
            )
          }
          {
            renderDropdownTrigger(
              NAV_SOLUTIONS,
              solutionsAnchor,
              openSolutions, // eslint-disable-line react-hooks/refs
              'solutions',
              ['/products', '/services'].includes(location.pathname),
            )
          }
          {(() => {
            const isActive = location.pathname === employeeLoginHref;
            return (
              <MuiLink
                {...(isExternalHref(employeeLoginHref)
                  ? { href: employeeLoginHref, target: '_blank', rel: 'noopener noreferrer' }
                  : { component: Link, to: employeeLoginHref })}
                underline="none"
                sx={{
                  ...desktopNavItemSx,
                  backgroundColor: isActive
                    ? (isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(102, 182, 229, 0.08)')
                    : 'transparent',
                  color: isActive
                    ? `${isLight ? '#0063A6' : '#66B6E5'} !important`
                    : `${normalColor} !important`,
                }}
              >
                Employee Login
              </MuiLink>
            );
          })()}
        </Box>

        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 1.25,
            flex: 1,
            justifyContent: 'flex-end',
          }}
        >
          <Tooltip title={colorModeLabel}>
            <IconButton
              aria-label={colorModeLabel}
              onClick={toggleTheme}
              sx={colorModeButtonSx}
            >
              <ColorModeIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="AI Chatbot">
            <IconButton
              aria-label="AI Chatbot"
              onClick={onChatToggle}
              sx={chatbotButtonSx}
            >
              <AIChatIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
          <Button
            onClick={() => setIsTalkToUsOpen(true)}
            size="small"
            sx={{
              borderRadius: 999,
              px: 2.25,
              py: 1,
              height: 36,
              minWidth: 0,
              backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#FFFFFF',
              color: (theme) => theme.palette.mode === 'light' ? '#FFFFFF' : '#0C0C0C',
              fontSize: '0.875rem',
              fontWeight: 500,
              lineHeight: 1.2,
              '&:hover': {
                backgroundColor: (theme) => theme.palette.mode === 'light' ? '#00528a' : '#F2F2F2',
              },
            }}
          >
            Let's Connect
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
                width: 200,
                height: 'auto',
                display: 'block',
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
              aria-label="AI Chatbot"
              onClick={onChatToggle}
              sx={chatbotButtonSx}
            >
              <AIChatIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton
              color="inherit"
              aria-label="Open navigation menu"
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
              filter: (theme) => theme.palette.mode === 'light' ? 'drop-shadow(0px 18px 44px rgba(0,0,0,0.1))' : 'drop-shadow(0px 18px 44px rgba(0,0,0,0.55))',
              backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.76)' : 'rgba(16, 25, 53, 0.76)',
              backgroundImage: (theme) => theme.palette.mode === 'light'
                ? 'linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.005))'
                : 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))',
              backdropFilter: 'blur(22px) saturate(135%)',
              WebkitBackdropFilter: 'blur(22px) saturate(135%)',
              border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.10)'}`,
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
      <TalkToUsDialog open={isTalkToUsOpen} onClose={() => setIsTalkToUsOpen(false)} />
    </AppBar>
  );
};

export default Navbar;

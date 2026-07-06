import React, { useState } from 'react';
import {
  Dialog,
  TextField,
  Button,
  IconButton,
  Box,
  Typography,
  MenuItem,
  CircularProgress,
  useTheme
} from '@mui/material';
import type { Theme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined';
import SendIcon from '@mui/icons-material/Send';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

export interface TalkToUsDialogProps {
  open: boolean;
  onClose: () => void;
}

const SERVICES = [
  'AI Development',
  'Cloud Solutions',
  'Digital Transformation',
  'Data Analytics',
  'IT Consulting',
  'Other'
];

// Actual Web3Forms access key provided by user
const WEB3FORMS_ACCESS_KEY = 'd9d9ec33-c880-45cb-b064-dc76008ff718';

const FONT = '"Plus Jakarta Sans", sans-serif';
const C = {
  bg: 'background.default',
  cardBg: 'background.paper',
  cardBorder: 'divider',
  blue: '#007CC4',
  blueLight: (theme: Theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
  textPrimary: 'text.primary',
  textMuted: 'text.secondary',
};

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

const TalkToUsDialog: React.FC<TalkToUsDialogProps> = ({ open, onClose }) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Validation
  const emailLooksValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
  const isValid = formData.name.trim() && emailLooksValid(formData.email) && formData.message.trim() && formData.service;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Lead: ${formData.service} inquiry from ${formData.name}`,
          from_name: formData.name,
          ...formData
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error: unknown) {
      const err = error as Error;
      console.error('Email submission error:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Failed to send message. Please try again later.');
    }
  };

  const handleClose = () => {
    onClose();
    // Reset after animation completes
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', service: '', message: '' });
      setErrorMessage('');
    }, 400);
  };

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      color: C.textPrimary,
      backgroundColor: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.03)',
      fontSize: '0.9rem',
      fontFamily: FONT,
      transition: 'all 0.3s ease',
      '& fieldset': {
        borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)',
        borderWidth: '1px',
        transition: 'all 0.3s ease'
      },
      '&:hover': {
        backgroundColor: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)',
      },
      '&:hover fieldset': {
        borderColor: isLight ? 'rgba(0, 124, 196,0.3)' : 'rgba(102, 182, 229,0.3)'
      },
      '&.Mui-focused': {
        backgroundColor: isLight ? '#fff' : 'rgba(20,26,33,0.8)',
        boxShadow: isLight ? '0 4px 20px rgba(0, 124, 196,0.08)' : '0 4px 20px rgba(102, 182, 229,0.1)',
      },
      '&.Mui-focused fieldset': {
        borderColor: C.blue,
        borderWidth: '2px'
      },
      '& input::placeholder': { color: 'rgba(150,150,150,0.6)', fontFamily: FONT, opacity: 1 },
      '& textarea::placeholder': { color: 'rgba(150,150,150,0.6)', fontFamily: FONT, opacity: 1 },
    },
    '& .MuiInputLabel-root': {
      fontFamily: FONT,
      fontSize: '0.88rem',
      color: C.textMuted,
      '&.Mui-focused': {
        color: C.blueLight,
      }
    }
  };

  const bgColor = isLight ? '#ffffff' : '#121829';

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: '20px', md: '24px' },
            backgroundColor: bgColor,
            backgroundImage: 'none',
            boxShadow: isLight
              ? '0 32px 64px rgba(0, 124, 196,0.15)'
              : '0 32px 64px rgba(0,0,0,0.6)',
            m: { xs: 2, sm: 3 },
            width: { xs: 'calc(100% - 32px)', sm: 'auto' },
            maxHeight: 'calc(100vh - 48px)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: isLight ? 'none' : '1px solid rgba(255,255,255,0.08)'
          }
        }
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', overflowY: 'auto', maxHeight: '100%' }}>
        {/* FORM PANEL */}
        <Box
          sx={{
            flex: 1,
            p: { xs: 2.5, sm: 3.5 },
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{ position: 'absolute', top: 12, right: 12, color: C.textMuted, '&:hover': { background: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)' } }}
          >
            <CloseIcon />
          </IconButton>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <Box
                component={motion.div}
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, textAlign: 'center', py: 4 }}
              >
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.2 }}>
                  <CheckCircleOutlinedIcon sx={{ fontSize: 80, color: '#10B981', mb: 3 }} />
                </motion.div>
                <Typography variant="h5" sx={{ fontFamily: FONT, fontWeight: 700, color: C.textPrimary, mb: 2 }}>
                  Message Sent!
                </Typography>
                <Typography sx={{ fontFamily: FONT, color: C.textMuted, fontSize: '1rem', mb: 5, lineHeight: 1.6, maxWidth: 300 }}>
                  Thank you for reaching out. Our experts will get back to you shortly.
                </Typography>
                <Button
                  variant="outlined"
                  onClick={handleClose}
                  sx={{
                    borderRadius: 999,
                    px: 6,
                    py: 1.2,
                    fontFamily: FONT,
                    fontWeight: 600,
                    borderColor: C.cardBorder,
                    color: C.textPrimary,
                    '&:hover': { borderColor: C.blue, backgroundColor: isLight ? 'rgba(0, 124, 196,0.05)' : 'rgba(102, 182, 229,0.05)' }
                  }}
                >
                  Done
                </Button>
              </Box>
            ) : (
              <Box
                component={motion.form}
                key="form"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                id="talk-to-us-form"
                onSubmit={handleSubmit}
                sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <motion.div variants={itemVariants}>
                  <Box sx={{
                    display: 'inline-flex', alignItems: 'center', px: 1.5, py: 0.5,
                    borderRadius: '20px', border: '1px solid rgba(0, 124, 196,0.35)',
                    background: isLight ? 'rgba(0, 124, 196,0.08)' : 'rgba(0, 124, 196,0.18)', mb: 1.5
                  }}>
                    <Typography sx={{ fontFamily: FONT, fontSize: '0.75rem', fontWeight: 600, color: C.blueLight, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                      LET'S CONNECT
                    </Typography>
                  </Box>
                  <Typography sx={{ fontFamily: FONT, fontSize: '1.25rem', fontWeight: 700, color: C.textPrimary, mb: 0.5 }}>
                    Send a Quick Message
                  </Typography>
                  <Typography sx={{ fontFamily: FONT, fontSize: '0.82rem', color: C.textMuted, mb: 2.5 }}>
                    Fill out the form below and we'll route it to the right team right away.
                  </Typography>
                </motion.div>

                {status === 'error' && (
                  <motion.div variants={itemVariants}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2, mb: 3, borderRadius: '12px', backgroundColor: 'rgba(244, 67, 54, 0.1)', border: '1px solid rgba(244, 67, 54, 0.25)', color: '#ef4444' }}>
                      <ErrorOutlinedIcon fontSize="small" />
                      <Typography sx={{ fontFamily: FONT, fontSize: '0.85rem' }}>{errorMessage}</Typography>
                    </Box>
                  </motion.div>
                )}

                {/* Grid container for input fields to save vertical space */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                    <motion.div variants={itemVariants}>
                      <TextField
                        required
                        fullWidth
                        size="small"
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        variant="outlined"
                        sx={inputSx}
                      />
                    </motion.div>
                    <motion.div variants={itemVariants}>
                      <TextField
                        required
                        fullWidth
                        size="small"
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        variant="outlined"
                        sx={inputSx}
                      />
                    </motion.div>
                  </Box>

                  <motion.div variants={itemVariants}>
                    <TextField
                      required
                      fullWidth
                      select
                      size="small"
                      label="Interested Product/Service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      variant="outlined"
                      sx={inputSx}
                      slotProps={{
                        select: {
                          MenuProps: {
                            slotProps: {
                              paper: {
                                sx: {
                                  backgroundColor: C.cardBg,
                                  backgroundImage: 'none',
                                  border: `1px solid ${C.cardBorder}`,
                                  borderRadius: '12px',
                                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                                  '& .MuiMenuItem-root': {
                                    fontFamily: FONT,
                                    fontSize: '0.9rem',
                                    color: C.textPrimary,
                                    py: 1,
                                  }
                                }
                              }
                            }
                          }
                        }
                      }}
                    >
                      {SERVICES.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <TextField
                      required
                      fullWidth
                      multiline
                      size="small"
                      rows={2.5}
                      label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      variant="outlined"
                      sx={inputSx}
                    />
                  </motion.div>
                </Box>

                <Box sx={{ mt: 'auto' }}>
                  <motion.div variants={itemVariants}>
                    <Button
                      type="submit"
                      form="talk-to-us-form"
                      variant="contained"
                      fullWidth
                      disabled={status === 'loading' || !isValid}
                      endIcon={status === 'loading' ? <CircularProgress size={18} color="inherit" /> : <SendIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        borderRadius: '12px',
                        py: 1.2,
                        fontFamily: FONT,
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        backgroundColor: C.blue,
                        color: '#fff',
                        textTransform: 'none',
                        boxShadow: '0 4px 14px rgba(0, 124, 196,0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: '#0063A6',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 24px rgba(0, 124, 196,0.4)',
                        },
                        '&.Mui-disabled': {
                          background: isLight ? 'rgba(0, 124, 196,0.2)' : 'rgba(0, 124, 196,0.3)',
                          color: isLight ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.5)',
                          boxShadow: 'none'
                        },
                      }}
                    >
                      {status === 'loading' ? 'Sending...' : 'Send Message'}
                    </Button>
                  </motion.div>
                </Box>
              </Box>
            )}
          </AnimatePresence>
        </Box>
      </Box>
    </Dialog>
  );
};

export default TalkToUsDialog;

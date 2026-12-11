/**
 * Ma3 - Application-wide constants
 * Ma3 is Kenyan slang for matatu - short, memorable, and culturally authentic
 */

export const APP_NAME = 'Ma3';
export const APP_TAGLINE = 'Panda. Lipa. Fika.';
export const APP_DESCRIPTION = 'A matatu app in development: routes, seat booking and trip tracking in one place';

/**
 * App Information
 */
export const APP_INFO = {
  name: APP_NAME,
  tagline: APP_TAGLINE,
  description: APP_DESCRIPTION,
  version: '1.0.0',
} as const;

/**
 * Navigation Routes
 */
export const ROUTES = {
  HOME: '/',
  BOOK_RIDE: '/book',
  ROUTES: '/routes',
  TRACKING: '/tracking',
  WALLET: '/wallet',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  SAFETY: '/safety',
  HELP: '/help',
  ABOUT: '/about',
  LOGIN: '/login',
  REGISTER: '/register',
  SACCO_DASHBOARD: '/sacco',
} as const;

/**
 * Navigation Links
 */
export const NAV_LINKS = [
  { name: 'Home', path: ROUTES.HOME, icon: 'home' },
  { name: 'Book Ride', path: ROUTES.BOOK_RIDE, icon: 'map-pin' },
  { name: 'Routes', path: ROUTES.ROUTES, icon: 'route' },
  { name: 'Tracking', path: ROUTES.TRACKING, icon: 'navigation' },
  { name: 'Wallet', path: ROUTES.WALLET, icon: 'wallet' },
] as const;

/**
 * Color Palette - Ma3 Branding
 * Primary: Deep green (representing Kenya)
 * Accent: Golden yellow (representing prosperity and matatu culture)
 */
export const COLORS = {
  primary: {
    DEFAULT: '#006B3F',
    light: '#008F54',
    dark: '#004D2D',
  },
  accent: {
    DEFAULT: '#FFB800',
    light: '#FFCC33',
    dark: '#CC9300',
  },
  secondary: {
    DEFAULT: '#1E3A5F',
    light: '#2A4A73',
    dark: '#152A45',
  },
  success: {
    DEFAULT: '#22C55E',
    light: '#4ADE80',
    dark: '#16A34A',
  },
  warning: {
    DEFAULT: '#F59E0B',
    light: '#FBBF24',
    dark: '#D97706',
  },
  danger: {
    DEFAULT: '#EF4444',
    light: '#F87171',
    dark: '#DC2626',
  },
  surface: {
    light: '#ffffff',
    dark: '#0F172A',
  },
  text: {
    light: '#0F172A',
    dark: '#F8FAFC',
  },
  muted: {
    light: '#64748B',
    dark: '#94A3B8',
  },
} as const;

/**
 * Breakpoints (matching Tailwind defaults)
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/**
 * API Endpoints
 */
export const API = {
  BASE_URL: (typeof process !== 'undefined' && process.env?.VITE_API_URL) || 'http://localhost:3000',
  ENDPOINTS: {
    AUTH: '/auth',
    USERS: '/users',
    ROUTES: '/routes',
    BOOKINGS: '/bookings',
    PAYMENTS: '/payments',
    TRACKING: '/tracking',
    SACCOS: '/saccos',
    VEHICLES: '/vehicles',
    DRIVERS: '/drivers',
    RATINGS: '/ratings',
    EMERGENCY: '/emergency',
  },
} as const;

/**
 * Storage Keys
 */
export const STORAGE_KEYS = {
  THEME: 'ma3_theme',
  AUTH_TOKEN: 'ma3_auth_token',
  REFRESH_TOKEN: 'ma3_refresh_token',
  USER: 'ma3_user',
  RECENT_ROUTES: 'ma3_recent_routes',
  FAVORITE_ROUTES: 'ma3_favorite_routes',
  EMERGENCY_CONTACTS: 'ma3_emergency_contacts',
  LANGUAGE: 'ma3_language',
  ONBOARDING_COMPLETE: 'ma3_onboarding_complete',
} as const;

/**
 * Payment Methods
 */
export const PAYMENT_METHODS = {
  MPESA: 'mpesa',
  AIRTEL_MONEY: 'airtel_money',
  TKASH: 'tkash',
  CARD: 'card',
  WALLET: 'wallet',
} as const;

/**
 * Vehicle Types
 */
export const VEHICLE_TYPES = {
  MATATU_14: { seats: 14, name: '14-Seater Matatu' },
  MATATU_33: { seats: 33, name: '33-Seater Bus' },
  SHUTTLE: { seats: 7, name: 'Shuttle' },
} as const;

/**
 * Popular Routes (Pilot Phase)
 */
export const PILOT_ROUTES = [
  { id: 'thika-nairobi', name: 'Thika - Nairobi CBD', distance: '45km', avgTime: '1hr 15min' },
  { id: 'thika-muranga', name: 'Thika - Murang\'a', distance: '55km', avgTime: '1hr 30min' },
  { id: 'ruiru-cbd', name: 'Ruiru - Nairobi CBD', distance: '25km', avgTime: '45min' },
  { id: 'juja-cbd', name: 'Juja - Nairobi CBD', distance: '35km', avgTime: '1hr' },
] as const;

/**
 * Fare Configuration
 */
export const FARE_CONFIG = {
  platformFee: 0.15, // 15% platform fee
  saccoShare: 0.05, // 5% SACCO share
  minFare: 30, // KES 30 minimum fare
  currency: 'KES',
  currencySymbol: 'KSh',
} as const;

/**
 * Rating Configuration
 */
export const RATING_CONFIG = {
  minRating: 1,
  maxRating: 5,
  suspensionThreshold: 3.5, // Drivers below 3.5 get suspended
} as const;

export type ThemePreset = 'stripe' | 'linear' | 'vercel' | 'custom';

export interface PortalTheme {
  preset: ThemePreset;
  primaryColor: string;
  backgroundColor: string;
  foregroundColor: string;
  accentColor: string;
  fontFamily: string;
  darkMode: boolean;
}

export interface ApiParameter {
  name: string;
  in: 'query' | 'path' | 'header' | 'body';
  type: string;
  required: boolean;
  description: string;
  example?: string;
}

export interface ApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  summary: string;
  description: string;
  parameters: ApiParameter[];
  requestBodyExample?: string;
  responseExample: string;
  statusCodes: { code: number; description: string }[];
  tags?: string[];
}

export interface SdkExample {
  language: 'javascript' | 'python' | 'curl';
  label: string;
  code: string;
}

export interface AuthGuide {
  method: string;
  description: string;
  steps: string[];
  codeExample: string;
  headerExample?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  changes: string[];
}

export interface PortalOverview {
  description: string;
  baseUrl: string;
  version: string;
  features: string[];
}

export interface PortalConfig {
  id?: string;
  name: string;
  tagline: string;
  theme: PortalTheme;
  overview: PortalOverview;
  endpoints: ApiEndpoint[];
  sdkExamples: SdkExample[];
  authGuide: AuthGuide;
  changelog: ChangelogEntry[];
}

export const THEME_PRESETS: Record<ThemePreset, Omit<PortalTheme, 'preset'>> = {
  stripe: {
    primaryColor: '#635BFF',
    backgroundColor: '#ffffff',
    foregroundColor: '#0a2540',
    accentColor: '#00D4FF',
    fontFamily: 'Inter, sans-serif',
    darkMode: false,
  },
  linear: {
    primaryColor: '#5E6AD2',
    backgroundColor: '#0f0f13',
    foregroundColor: '#f2f2f2',
    accentColor: '#9b8afb',
    fontFamily: 'Inter, sans-serif',
    darkMode: true,
  },
  vercel: {
    primaryColor: '#000000',
    backgroundColor: '#ffffff',
    foregroundColor: '#111111',
    accentColor: '#0070f3',
    fontFamily: 'Geist, sans-serif',
    darkMode: false,
  },
  custom: {
    primaryColor: '#6366f1',
    backgroundColor: '#ffffff',
    foregroundColor: '#111827',
    accentColor: '#8b5cf6',
    fontFamily: 'Inter, sans-serif',
    darkMode: false,
  },
};

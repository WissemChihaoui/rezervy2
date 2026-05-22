import 'src/global.css'

import InitColorSchemeScript from '@mui/material/InitColorSchemeScript'

import { CONFIG } from 'src/config-global'
import { primary } from 'src/theme/core/palette'
import { schemeConfig } from 'src/theme/scheme-config'
import { ThemeProvider } from 'src/theme/theme-provider'

import { ProgressBar } from 'src/components/progress-bar'
import { MotionLazy } from 'src/components/animate/motion-lazy'
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings'
import { AuthProvider } from 'src/auth/context/jwt'

// ----------------------------------------------------------------------

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: primary.main,
}

export const metadata = {
  metadataBase: new URL('https://rezervy.io'),
  title: {
    default: 'Rezervy — Réservation beauté en Tunisie',
    template: '%s | Rezervy',
  },
  description: 'Réservez votre salon de beauté en Tunisie en quelques clics. Coiffure, hammam, spa, barbier — trouvez et réservez en ligne dans les 24 gouvernorats.',
   icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'your-google-search-console-token',   // add when you verify
  },
}

export default async function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript
          defaultMode={schemeConfig.defaultMode}
          modeStorageKey={schemeConfig.modeStorageKey}
        />
        <AuthProvider>
          <SettingsProvider settings={defaultSettings}>
            <ThemeProvider>
              <MotionLazy>
                <ProgressBar />
                <SettingsDrawer />
                {children}
              </MotionLazy>
            </ThemeProvider>
          </SettingsProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lumina.wellness',
  appName: 'Lumina',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0f0f1a',
      showSpinner: true,
      spinnerColor: '#8b5cf6'
    },
    StatusBar: {
      style: 'dark',
      backgroundColor: '#0f0f1a'
    },
    Keyboard: {
      resize: 'body',
      resizeOnFullScreen: true
    }
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#0f0f1a'
  },
  ios: {
    backgroundColor: '#0f0f1a',
    contentInset: 'always'
  }
};

export default config;

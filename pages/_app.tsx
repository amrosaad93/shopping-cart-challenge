import type { AppProps } from 'next/app';
import { IntlProvider } from 'react-intl';
import translations from '../translations/en.json';
import '../styles/globals.css';

/**
 * Main App component
 * Sets up react-intl provider for internationalization
 */
export default function App({ Component, pageProps }: AppProps) {
  return (
    <IntlProvider locale="en" messages={translations}>
      <Component {...pageProps} />
    </IntlProvider>
  );
}


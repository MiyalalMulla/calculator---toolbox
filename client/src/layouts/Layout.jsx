import React, { useState, useEffect, createContext } from 'react';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';

export const ConfigContext = createContext({
  ADS_ENABLED: false,
  AFFILIATE_ENABLED: false,
  ANALYTICS_ENABLED: false,
  ADSENSE_CLIENT_ID: ''
});

export function Layout({ children }) {
  const [config, setConfig] = useState({
    ADS_ENABLED: false,
    AFFILIATE_ENABLED: false,
    ANALYTICS_ENABLED: false,
    ADSENSE_CLIENT_ID: ''
  });

  useEffect(() => {
    // Fetch configs from Express backend
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        setConfig(data);
        
        // Dynamic AdSense Tag Injector in Production
        if (data.ADS_ENABLED && data.ADSENSE_CLIENT_ID) {
          const script = document.createElement('script');
          script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${data.ADSENSE_CLIENT_ID}`;
          script.async = true;
          script.crossOrigin = "anonymous";
          document.head.appendChild(script);
        }
      })
      .catch(() => {
        // Fallback offline settings
        console.warn('API Config load failed. Falling back to default offline flags.');
      });
  }, []);

  return (
    <ConfigContext.Provider value={config}>
      <div class="min-h-screen flex flex-col bg-[#F8FAFC]">
        <Header />
        <main class="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </ConfigContext.Provider>
  );
}

export default Layout;

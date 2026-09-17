import React, { useEffect, useContext } from 'react';
import { ConfigContext } from '../../layouts/Layout.jsx';

export function AdSlot({ type = 'horizontal', className = '' }) {
  const { ADS_ENABLED, ADSENSE_CLIENT_ID } = useContext(ConfigContext);

  useEffect(() => {
    if (ADS_ENABLED) {
      try {
        // Trigger Google AdSense load
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.warn('AdSense push error:', e);
      }
    }
  }, [ADS_ENABLED]);

  // Dimension settings to prevent Cumulative Layout Shift (CLS)
  const slotStyles = {
    horizontal: {
      minHeight: '90px',
      maxHeight: '90px',
      width: '100%',
      maxWidth: '728px'
    },
    vertical: {
      minHeight: '600px',
      maxHeight: '600px',
      width: '160px'
    },
    square: {
      minHeight: '250px',
      maxHeight: '250px',
      width: '300px'
    }
  };

  const style = slotStyles[type] || slotStyles.horizontal;

  if (ADS_ENABLED) {
    return (
      <div 
        class={`mx-auto my-6 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-card overflow-hidden ${className}`}
        style={style}
      >
        <ins
          class="adsbygoogle"
          style={{ display: 'block', width: '100%', height: '100%' }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Development placeholder (safe dimensions, no layout shift)
  return (
    <div 
      class={`mx-auto my-6 flex flex-col items-center justify-center bg-slate-50/50 border border-dashed border-slate-200 rounded-card text-slate-400 p-2 text-center select-none ${className}`}
      style={style}
    >
      <span class="text-xs uppercase tracking-wider font-semibold text-slate-400">Advertisement</span>
      <span class="text-[10px] text-slate-300">Space Reserved (Type: {type})</span>
    </div>
  );
}

export default AdSlot;

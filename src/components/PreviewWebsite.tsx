import React, { useState, useRef } from 'react';
import { WebsiteConfig, ThemeColor, LayoutStyle, SubmittedLead } from '../types';
import DynamicIcon from './DynamicIcon';

interface PreviewWebsiteProps {
  config: WebsiteConfig;
  onAddLead: (lead: Omit<SubmittedLead, 'id' | 'submittedAt' | 'status'>) => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export default function PreviewWebsite({ config, onAddLead }: PreviewWebsiteProps) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  
  // Local form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: config.services[0]?.name || 'Ecommerce Solutions',
    message: ''
  });
  
  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);

  // Theme color styling mappings
  // To bypass tailwind compilation on arbitrary class strings, we explicitly declare mappings for theme properties.
  const isDark = config.layoutStyle === 'modern_bento';

  // Theme color styling mappings
  // To bypass tailwind compilation on arbitrary class strings, we explicitly declare mappings for theme properties.
  const themeAccentStyle = {
    indigo: {
      accentText: isDark ? 'text-indigo-400' : 'text-indigo-600',
      accentBg: 'bg-indigo-600',
      accentBgHover: 'hover:bg-indigo-700',
      accentBgLight: isDark ? 'bg-indigo-950/40' : 'bg-indigo-50',
      accentBorder: isDark ? 'border-indigo-500/30' : 'border-indigo-600',
      accentFocusRing: 'focus:ring-indigo-500',
      logoBg: isDark ? '#1e1b4b' : '#e0e7ff',
      textColorLight: isDark ? 'text-indigo-200' : 'text-indigo-950',
      pillBg: isDark ? 'bg-indigo-950/60 text-indigo-300 border-indigo-900/40' : 'bg-indigo-100 text-indigo-800 border-indigo-200'
    },
    emerald: {
      accentText: isDark ? 'text-emerald-400' : 'text-emerald-600',
      accentBg: 'bg-emerald-600',
      accentBgHover: 'hover:bg-emerald-700',
      accentBgLight: isDark ? 'bg-emerald-950/40' : 'bg-emerald-50',
      accentBorder: isDark ? 'border-emerald-500/30' : 'border-emerald-600',
      accentFocusRing: 'focus:ring-emerald-500',
      logoBg: isDark ? '#064e3b' : '#d1fae5',
      textColorLight: isDark ? 'text-emerald-200' : 'text-emerald-950',
      pillBg: isDark ? 'bg-emerald-950/60 text-emerald-300 border-emerald-900/40' : 'bg-emerald-100 text-emerald-800 border-emerald-200'
    },
    amber: {
      accentText: isDark ? 'text-amber-400' : 'text-amber-600',
      accentBg: 'bg-amber-600',
      accentBgHover: 'hover:bg-amber-700',
      accentBgLight: isDark ? 'bg-amber-950/40' : 'bg-amber-50',
      accentBorder: isDark ? 'border-amber-500/30' : 'border-amber-600',
      accentFocusRing: 'focus:ring-amber-500',
      logoBg: isDark ? '#451a03' : '#fef3c7',
      textColorLight: isDark ? 'text-amber-200' : 'text-amber-950',
      pillBg: isDark ? 'bg-amber-950/60 text-amber-300 border-amber-900/40' : 'bg-amber-100 text-amber-800 border-amber-200'
    },
    rose: {
      accentText: isDark ? 'text-rose-400' : 'text-rose-600',
      accentBg: 'bg-rose-600',
      accentBgHover: 'hover:bg-rose-700',
      accentBgLight: isDark ? 'bg-rose-950/40' : 'bg-rose-50',
      accentBorder: isDark ? 'border-rose-500/30' : 'border-rose-600',
      accentFocusRing: 'focus:ring-rose-500',
      logoBg: isDark ? '#4c0519' : '#ffe4e6',
      textColorLight: isDark ? 'text-rose-200' : 'text-rose-950',
      pillBg: isDark ? 'bg-rose-950/60 text-rose-300 border-rose-900/40' : 'bg-rose-100 text-rose-800 border-rose-200'
    },
    sky: {
      accentText: isDark ? 'text-sky-450' : 'text-sky-600',
      accentBg: 'bg-sky-500',
      accentBgHover: 'hover:bg-sky-600',
      accentBgLight: isDark ? 'bg-sky-950/40' : 'bg-sky-50',
      accentBorder: isDark ? 'border-sky-500/30' : 'border-sky-500',
      accentFocusRing: 'focus:ring-sky-500',
      logoBg: isDark ? '#082f49' : '#e0f2fe',
      textColorLight: isDark ? 'text-sky-200' : 'text-sky-950',
      pillBg: isDark ? 'bg-sky-950/60 text-sky-300 border-sky-900/40' : 'bg-sky-100 text-sky-800 border-sky-200'
    },
    violet: {
      accentText: isDark ? 'text-violet-400' : 'text-violet-600',
      accentBg: 'bg-violet-600',
      accentBgHover: 'hover:bg-violet-700',
      accentBgLight: isDark ? 'bg-violet-950/40' : 'bg-violet-50',
      accentBorder: isDark ? 'border-violet-500/30' : 'border-violet-600',
      accentFocusRing: 'focus:ring-violet-500',
      logoBg: isDark ? '#2e1065' : '#ede9fe',
      textColorLight: isDark ? 'text-violet-200' : 'text-violet-950',
      pillBg: isDark ? 'bg-violet-950/60 text-violet-300 border-violet-900/40' : 'bg-violet-100 text-violet-800 border-violet-200'
    },
    slate: {
      accentText: isDark ? 'text-zinc-300' : 'text-slate-600',
      accentBg: 'bg-zinc-700',
      accentBgHover: 'hover:bg-zinc-800',
      accentBgLight: isDark ? 'bg-zinc-800/40' : 'bg-slate-100',
      accentBorder: isDark ? 'border-zinc-700/30' : 'border-slate-600',
      accentFocusRing: 'focus:ring-slate-500',
      logoBg: isDark ? '#27272a' : '#e2e8f0',
      textColorLight: isDark ? 'text-zinc-200' : 'text-slate-950',
      pillBg: isDark ? 'bg-zinc-800 text-zinc-300 border-zinc-700' : 'bg-slate-200 text-slate-800 border-slate-300'
    }
  };

  const style = themeAccentStyle[config.primaryColor || config.themeColor] || themeAccentStyle.indigo;
  const primaryStyle = style;
  const secondaryStyle = themeAccentStyle[config.secondaryColor || 'indigo'] || themeAccentStyle.indigo;

  const themeAccentColors = {
    indigo: 'bg-indigo-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    sky: 'bg-sky-500',
    violet: 'bg-violet-500',
    slate: 'bg-slate-500'
  };

  const themeShadowColors = {
    indigo: 'shadow-indigo-500/10',
    emerald: 'shadow-emerald-500/10',
    amber: 'shadow-amber-500/10',
    rose: 'shadow-rose-500/10',
    sky: 'shadow-sky-500/10',
    violet: 'shadow-violet-500/10',
    slate: 'shadow-slate-500/10'
  };

  const getFontPairingStyles = () => {
    switch (config.fontPairing) {
      case 'Open Sans & Lato':
        return {
          '--preview-font-sans': '"Open Sans", sans-serif',
          '--preview-font-heading': '"Open Sans", sans-serif',
          '--preview-font-mono': '"Lato", sans-serif',
        } as React.CSSProperties;
      case 'Montserrat & Roboto':
        return {
          '--preview-font-sans': '"Roboto", sans-serif',
          '--preview-font-heading': '"Montserrat", sans-serif',
          '--preview-font-mono': '"JetBrains Mono", monospace',
        } as React.CSSProperties;
      case 'Playfair Display & Open Sans':
        return {
          '--preview-font-sans': '"Open Sans", sans-serif',
          '--preview-font-heading': '"Playfair Display", serif',
          '--preview-font-mono': '"JetBrains Mono", monospace',
        } as React.CSSProperties;
      case 'Plus Jakarta Sans & JetBrains Mono':
      default:
        return {
          '--preview-font-sans': '"Plus Jakarta Sans", sans-serif',
          '--preview-font-heading': '"Plus Jakarta Sans", sans-serif',
          '--preview-font-mono': '"JetBrains Mono", monospace',
        } as React.CSSProperties;
    }
  };

  // Active items
  const activeServices = config.services.filter(s => s.enabled);
  const activeCaseStudies = config.caseStudies.filter(c => c.enabled);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add lead down to parent state
    onAddLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      message: formData.message
    });

    // Clear form & show success
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: activeServices[0]?.name || 'Ecommerce Solutions',
      message: ''
    });

    setFormSuccessMessage(`Success! Your Blueprint Request sent to ${config.email}. The workspace captured your submission.`);
    setTimeout(() => {
      setFormSuccessMessage(null);
    }, 6000);
  };

  // Resolve view container widths
  const viewportWidths = {
    desktop: 'w-full',
    tablet: 'w-[760px] border-x border-slate-200 shadow-xl',
    mobile: 'w-[375px] border-x border-slate-200 shadow-xl'
  };

  // Layout-specific styling wrappers
  const getLayoutClasses = () => {
    if (config.layoutStyle === 'minimal_elegant') {
      return {
        card: 'bg-white p-6 border border-slate-100 rounded-none shadow-none text-left',
        sectionHeader: 'text-left max-w-3xl mb-12',
        button: 'px-6 py-2.5 rounded-none font-bold tracking-tight text-white transition-all',
        gridParent: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
        heroClass: 'py-20 bg-white border-b border-slate-100 text-left',
        sectionClass: 'py-20 bg-white border-b border-slate-100'
      };
    }
    if (config.layoutStyle === 'bold_neo') {
      return {
        card: 'bg-white p-8 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] transition-all text-left',
        sectionHeader: 'text-center max-w-3xl mb-16 uppercase',
        button: 'px-7 py-3 rounded-xl font-black text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] uppercase transition-all',
        gridParent: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
        heroClass: 'py-24 bg-yellow-50/20 border-b-3 border-slate-900 text-center',
        sectionClass: 'py-24 bg-white border-b-3 border-slate-900'
      };
    }
    // modern_bento by default (Obsidian Dark Theme)
    return {
      card: 'bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/85 hover:border-zinc-700/60 hover:bg-zinc-900/80 transition-all flex flex-col justify-between text-left',
      sectionHeader: 'text-center max-w-3xl mx-auto mb-16',
      button: `px-6 py-3 rounded-2xl font-bold text-white shadow-lg ${themeShadowColors[config.primaryColor || config.themeColor] || 'shadow-emerald-500/10'} transition-all`,
      gridParent: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
      heroClass: 'relative py-24 lg:py-32 bg-zinc-950 text-zinc-100 overflow-hidden border-b border-zinc-900',
      sectionClass: 'py-24 bg-zinc-950 text-zinc-100 border-y border-zinc-900'
    };
  };

  const layout = getLayoutClasses();

  return (
    <div className="flex flex-col h-full bg-slate-100" id="preview-website-container">
      
      {/* Device Toolbar Controls */}
      <div className="bg-slate-900 text-slate-400 p-3 px-5 flex items-center justify-between border-b border-slate-800 shrink-0 select-none">
        
        {/* URL search mockup */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-950 border border-slate-800 px-4 py-1.5 rounded-xl w-72">
          <DynamicIcon name="Compass" size={12} className="text-slate-600 shrink-0" />
          <span className="truncate select-none">https://marketops.in/{config.businessName.toLowerCase().replace(/\s+/g, '-')}</span>
        </div>

        {/* Action labels */}
        <div className="flex items-center gap-1.5 text-xs font-bold text-white">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Live Build Preview</span>
        </div>

        {/* Viewport Toggles */}
        <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-0.5" id="viewport-navbar-toggles">
          {(['desktop', 'tablet', 'mobile'] as ViewportMode[]).map((mode) => {
            const icons = { desktop: 'Laptop', tablet: 'Tablet', mobile: 'Smartphone' };
            const isSelected = viewport === mode;
            return (
              <button
                key={mode}
                onClick={() => setViewport(mode)}
                className={`p-1.5 rounded ${isSelected ? 'bg-slate-800 text-white' : 'hover:text-slate-200 hover:bg-slate-800/40 text-slate-500'}`}
                title={`${mode} Viewport`}
                id={`viewport-toggle-${mode}`}
              >
                <DynamicIcon name={icons[mode]} size={13} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic scaled viewport canvas frame wrapper */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex justify-center items-start scroll-smooth">
        <div 
          className={`transition-all duration-300 ease-out flex flex-col min-h-full preview-site-container ${viewportWidths[viewport]} ${isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-slate-900'}`}
          style={{
            ...getFontPairingStyles(),
            fontFamily: 'var(--preview-font-sans, "Plus Jakarta Sans"), sans-serif'
          }}
        >
          <style dangerouslySetInnerHTML={{ __html: `
            .preview-site-container h1, 
            .preview-site-container h2, 
            .preview-site-container h3, 
            .preview-site-container h4,
            .preview-site-container .font-heading {
              font-family: var(--preview-font-heading, "Plus Jakarta Sans"), sans-serif !important;
            }
            .preview-site-container {
              font-family: var(--preview-font-sans, "Plus Jakarta Sans"), sans-serif !important;
            }
            .preview-site-container code, 
            .preview-site-container .font-mono {
              font-family: var(--preview-font-mono, "JetBrains Mono"), monospace !important;
            }
          `}} />
          
          {/* Header */}
          <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${config.layoutStyle === 'bold_neo' ? 'border-b-3 border-slate-900 bg-white/95' : config.layoutStyle === 'minimal_elegant' ? 'bg-white border-slate-105' : isDark ? 'bg-zinc-950/90 border-zinc-900 text-zinc-150' : 'bg-white/95 border-b-2 border-slate-100'}`}>
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
              
              {/* Logo section */}
              <div className="flex items-center gap-2.5">
                <div 
                  className={`w-10 h-10 flex items-center justify-center shrink-0 ${config.layoutStyle === 'bold_neo' ? 'border-2 border-slate-900 rounded-lg shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]' : 'rounded-xl'}`}
                  style={{ backgroundColor: style.logoBg, color: style.accentText.includes('sky') ? '#0284c7' : '' }}
                >
                  <DynamicIcon name={config.logoIcon || 'Compass'} className={style.accentText} size={22} />
                </div>
                <span className={`font-extrabold text-lg tracking-tight ${isDark ? 'text-zinc-50' : 'text-slate-900'}`}>{config.businessName}</span>
              </div>

              {/* Navigation links targeting land anchor sections */}
              <nav className="hidden md:flex items-center gap-7">
                <a href="#preview-services" className={`font-bold text-xs uppercase tracking-wider ${isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-950'} transition-all`}>Services</a>
                <a href="#preview-about" className={`font-bold text-xs uppercase tracking-wider ${isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-950'} transition-all`}>About Us</a>
                <a href="#preview-case-studies" className={`font-bold text-xs uppercase tracking-wider ${isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-950'} transition-all`}>Case Studies</a>
                <a href="#preview-contact" className={`font-bold text-xs uppercase tracking-wider ${isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-950'} transition-all`}>Contact</a>
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <a 
                  href="#preview-contact" 
                  className={`text-[11px] font-black uppercase text-center ${style.accentBg} ${style.accentBgHover} transition-all ${
                    config.layoutStyle === 'bold_neo' 
                      ? 'border-2 border-slate-900 px-4 py-2 rounded-lg shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] text-white' 
                      : config.layoutStyle === 'minimal_elegant' 
                        ? 'px-5 py-2.5 rounded-none text-white' 
                        : 'px-5 py-2.5 rounded-xl text-white shadow-md'
                  }`}
                >
                  {config.heroButtonText || 'Contact'}
                </a>
              </div>
            </div>
          </header>

          {/* Render success lead banner */}
          {formSuccessMessage && (
            <div className="bg-emerald-600 text-white p-4 font-semibold text-xs text-center sticky top-20 z-50 animate-bounce flex items-center justify-center gap-2 shrink-0">
              <DynamicIcon name="CheckCircle" size={16} />
              <span>{formSuccessMessage}</span>
            </div>
          )}

          {/* Hero Section */}
          <section className={layout.heroClass}>
            {/* Ambient Background blur dots */}
            {config.layoutStyle === 'modern_bento' && (
              <>
                <div className="absolute inset-0 bg-[#09090b] bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"></div>
                <div className={`absolute -top-12 right-12 w-80 h-80 rounded-full filter blur-[100px] opacity-20 -z-10 ${themeAccentColors[config.primaryColor || config.themeColor] || 'bg-emerald-500'}`}></div>
                <div className={`absolute -bottom-12 left-12 w-80 h-80 rounded-full filter blur-[100px] opacity-15 -z-10 ${themeAccentColors[config.secondaryColor || 'indigo'] || 'bg-indigo-500'}`}></div>
              </>
            )}

            <div className="max-w-4xl mx-auto px-6 text-center">
              <div className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold tracking-wide mb-6 ${
                config.layoutStyle === 'bold_neo' ? 'border-3 border-slate-900 bg-white text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]' : style.pillBg
              }`}>
                <DynamicIcon name="Sparkles" size={12} className={isDark ? primaryStyle.accentText : ''} />
                <span>Small Business Performance Agency</span>
              </div>
              
              <h1 className={`font-extrabold tracking-tight leading-tight mb-6 ${
                isDark ? 'text-white' : 'text-slate-900'
              } ${
                viewport === 'mobile' ? 'text-3xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}>
                {config.heroHeading}
              </h1>
              
              <p className={`font-semibold text-sm leading-relaxed max-w-2xl mx-auto mb-10 ${
                isDark ? 'text-zinc-400' : 'text-slate-600'
              }`}>
                {config.heroSubheading}
              </p>

              {/* Media buying and performance stats row */}
              {isDark && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 mb-10 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 backdrop-blur-sm max-w-3xl mx-auto text-left">
                  <div>
                    <p className={`text-xl font-black tracking-tight ${primaryStyle.accentText}`}>$100,531,880+</p>
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-none mt-1">Ad Spends Managed</p>
                  </div>
                  <div>
                    <p className={`text-xl font-black tracking-tight ${secondaryStyle.accentText}`}>+37% Avg.</p>
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-none mt-1">ROAS Lift Boost</p>
                  </div>
                  <div>
                    <p className={`text-xl font-black tracking-tight ${primaryStyle.accentText}`}>1.8 Seconds</p>
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-none mt-1">Store Page Speed</p>
                  </div>
                  <div>
                    <p className={`text-xl font-black tracking-tight ${secondaryStyle.accentText}`}>68% Revenue</p>
                    <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-none mt-1">Retention Lift</p>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="#preview-contact" 
                  className={`w-full sm:w-auto text-xs text-center ${style.accentBg} ${style.accentBgHover} ${
                    config.layoutStyle === 'bold_neo' 
                      ? 'px-8 py-3.5 border-3 border-slate-900 font-black rounded-lg shadow-[3px_3px_0px_rgba(15,23,42,1)] text-white' 
                      : config.layoutStyle === 'minimal_elegant' 
                        ? 'px-8 py-3.5 rounded-none font-bold text-white' 
                        : 'px-8 py-3.5 rounded-2xl font-bold text-white shadow-xl shadow-slate-900/10'
                  }`}
                >
                  {config.heroButtonText}
                </a>
                <a 
                  href="#preview-services" 
                  className={`w-full sm:w-auto px-8 py-3.5 text-xs font-bold transition-all text-center ${
                    config.layoutStyle === 'bold_neo' 
                      ? 'border-3 border-slate-900 rounded-lg shadow-[3px_3px_0px_rgba(15,23,42,1)] bg-slate-100 text-slate-700 hover:bg-slate-200' 
                      : config.layoutStyle === 'minimal_elegant' 
                        ? 'rounded-none border border-slate-300 bg-white text-slate-700 hover:bg-slate-200' 
                        : isDark
                          ? 'rounded-2xl bg-zinc-900/60 text-zinc-300 hover:bg-zinc-900 border border-zinc-800'
                          : 'rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Explore Showcase
                </a>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="preview-services" className={layout.sectionClass}>
            <div className="max-w-7xl mx-auto px-6">
              
              <div className={layout.sectionHeader}>
                <span className={`text-xs font-extrabold tracking-widest uppercase ${style.accentText}`}>Services Column</span>
                <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 mb-3 ${isDark ? 'text-zinc-50' : 'text-slate-900'}`}>Core Specialist Services</h2>
                <p className={`font-semibold text-sm ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Precision growth systems tailored specifically for Small Businesses.</p>
              </div>

              {activeServices.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <p className="text-sm">No services selected in builder toolbar.</p>
                </div>
              ) : (
                <div className={layout.gridParent}>
                  {activeServices.map((service) => (
                    <div 
                      key={service.id} 
                      className={layout.card}
                    >
                      <div className="space-y-4">
                        <div 
                          className={`w-11 h-11 flex items-center justify-center shrink-0 ${
                            config.layoutStyle === 'bold_neo' ? 'border-2 border-slate-900 rounded-lg' : 'rounded-xl'
                          }`}
                          style={{ backgroundColor: style.logoBg, color: style.accentText.includes('sky') ? '#0284c7' : '' }}
                        >
                          <DynamicIcon name="CheckCircle" className={style.accentText} size={20} />
                        </div>
                        <div>
                          <h3 className={`text-base font-extrabold tracking-tight ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>{service.name}</h3>
                          <p className={`text-xs font-medium mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>{service.longDescription}</p>
                        </div>
                      </div>

                      {/* Highlights */}
                      <div className={`pt-5 mt-5 border-t space-y-2 ${isDark ? 'border-zinc-800/80' : 'border-slate-100'}`}>
                        <ul className="space-y-1.5">
                          {service.features.map((f, idx) => (
                            <li key={idx} className={`flex items-start gap-2 text-[11px] font-semibold ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                              <span className={`text-[12px] font-black shrink-0 ${style.accentText}`}>✓</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* About Us Section */}
          <section id="preview-about" className={`py-20 text-left ${isDark ? 'bg-zinc-950 border-t border-zinc-900' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left col */}
                <div className="lg:col-span-7 space-y-6">
                  <span className={`text-xs font-extrabold tracking-widest uppercase ${style.accentText}`}>Biography Story</span>
                  <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug ${isDark ? 'text-zinc-50' : 'text-slate-900'}`}>
                    {config.aboutHeading}
                  </h2>
                  <p className={`font-semibold text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
                    {config.aboutStory}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                    {config.values.map((v) => (
                      <div 
                        key={v.id} 
                        className={`p-4 text-left ${
                          config.layoutStyle === 'bold_neo' 
                            ? 'border-2 border-slate-900 bg-white rounded-xl' 
                            : isDark
                              ? 'bg-zinc-900/30 border border-zinc-800/80 rounded-2xl'
                              : 'rounded-xl border border-slate-100 bg-slate-50/50'
                        }`}
                      >
                        <h4 className={`font-extrabold text-xs tracking-tight ${isDark ? 'text-zinc-100' : 'text-slate-800'}`}>{v.title}</h4>
                        <p className={`text-[10px] font-semibold mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>{v.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right col: Team */}
                <div className={`lg:col-span-5 p-6 md:p-8 rounded-3xl border ${isDark ? 'bg-zinc-900/20 border-zinc-800/80' : 'bg-slate-50/50 border-slate-100'}`}>
                  <h3 className={`text-lg font-extrabold mb-6 ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>{config.aboutTeamHeading || 'Our Leaders'}</h3>
                  <div className="space-y-6">
                    {config.team.map((member) => (
                      <div 
                        key={member.id} 
                        className={`p-4 flex flex-col sm:flex-row gap-3 items-start ${
                          config.layoutStyle === 'bold_neo' 
                            ? 'border-2 border-slate-900 bg-white rounded-lg shadow-[2px_2px_0px_rgba(15,23,42,1)]' 
                            : isDark
                              ? 'bg-zinc-950 border border-zinc-800/60 rounded-2xl shadow-sm'
                              : 'bg-white rounded-2xl border border-slate-100 shadow-sm'
                        }`}
                      >
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 uppercase"
                          style={{ backgroundColor: style.logoBg, color: style.accentText.includes('sky') ? '#0284c7' : '' }}
                        >
                          {member.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div className="text-left space-y-1">
                          <h4 className={`font-bold text-xs ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>{member.name}</h4>
                          <span className={`text-[10px] uppercase tracking-wider font-extrabold block ${style.accentText}`}>{member.role}</span>
                          <p className={`text-[11px] leading-relaxed font-medium ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>{member.bio}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Case Studies Section */}
          <section id="preview-case-studies" className={`py-20 border-t ${isDark ? 'bg-zinc-950 border-zinc-900' : 'bg-slate-50 border-slate-100'}`}>
            <div className="max-w-7xl mx-auto px-6">
              
              <div className={layout.sectionHeader}>
                <span className={`text-xs font-extrabold tracking-widest uppercase ${style.accentText}`}>Proven Cases</span>
                <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 mb-2 ${isDark ? 'text-zinc-50' : 'text-slate-900'}`}>Selected Performance Highlights</h2>
                <p className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Real growth margins achieved for local SMB operations globally.</p>
              </div>

              {activeCaseStudies.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <p className="text-xs">No active case studies designated.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeCaseStudies.map((cs) => (
                    <div 
                      key={cs.id}
                      className={`overflow-hidden flex flex-col justify-between h-full ${
                        config.layoutStyle === 'bold_neo' 
                          ? 'border-3 border-slate-900 bg-white rounded-xl shadow-[4px_4px_0px_rgba(15,23,42,1)]' 
                          : isDark
                            ? 'bg-zinc-900/40 border border-zinc-800/80 rounded-2xl hover:border-zinc-700/60 hover:bg-zinc-900/80 transition-all'
                            : 'bg-white rounded-2xl border border-slate-100 shadow-sm'
                      }`}
                    >
                      <div className="text-left">
                        <div className={`h-40 overflow-hidden relative border-b ${isDark ? 'bg-zinc-850 border-zinc-800' : 'bg-slate-100 border-slate-100'}`}>
                          <img src={cs.imageUrl} alt={cs.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className={`absolute top-3 left-3 px-2 py-1 text-[9px] font-bold rounded ${config.layoutStyle === 'bold_neo' ? 'border-2 border-slate-900 bg-white' : isDark ? 'bg-zinc-900 border border-zinc-805 text-zinc-350' : 'bg-white/90 backdrop-blur-md text-slate-705'}`}>
                            {cs.category}
                          </div>
                        </div>

                        <div className="p-5">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400">{cs.client}</span>
                          <h4 className={`font-extrabold text-sm mt-0.5 leading-snug mb-2 ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>{cs.title}</h4>
                          <p className={`text-[11px] leading-relaxed font-semibold ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>{cs.summary}</p>
                        </div>
                      </div>

                      {/* Stat display */}
                      <div className={`p-5 border-t flex items-center justify-between ${isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-slate-50 border-slate-100'}`}>
                        <div>
                          <p className={`text-xl font-black ${style.accentText}`}>{cs.metricValue}</p>
                          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{cs.metricLabel}</p>
                        </div>
                        <ul className={`text-[10px] space-y-0.5 text-right font-bold max-w-[50%] ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                          {cs.results.slice(0,2).map((r, i) => (
                            <li key={i} className="truncate">• {r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </section>

          {/* Contact Us Section */}
          <section id="preview-contact" className={`py-20 border-t ${isDark ? 'bg-zinc-950 border-zinc-900' : 'bg-white border-slate-100'} text-left`}>
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Contact Columns */}
                <div className="space-y-6">
                  <span className={`text-xs font-extrabold tracking-widest uppercase ${style.accentText}`}>Consultation blueprints</span>
                  <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug ${isDark ? 'text-zinc-50' : 'text-slate-900'}`}>Let's build your revenue blueprint</h2>
                  <p className={`font-semibold text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>
                    Submit your query. Our strategy partners analyze your existing channels and deliver a tactical checklist tailored for your budget.
                  </p>

                  <div className="space-y-4 pt-2">
                    <div className="flex gap-3">
                      <div className={`p-2 rounded shrink-0 self-center ${isDark ? 'bg-zinc-900 text-zinc-430' : 'bg-slate-100 text-slate-600'}`}>
                        <DynamicIcon name="Mail" size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Business Query Mail ID</p>
                        <a href={`mailto:${config.email}`} className={`text-xs font-bold ${style.accentText} hover:underline`}>{config.email}</a>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className={`p-2 rounded shrink-0 self-center ${isDark ? 'bg-zinc-900 text-zinc-430' : 'bg-slate-100 text-slate-600'}`}>
                        <DynamicIcon name="Phone" size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Helpline Hotline</p>
                        <p className={`text-xs font-bold ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>{config.phone}</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className={`p-2 rounded shrink-0 self-center ${isDark ? 'bg-zinc-900 text-zinc-430' : 'bg-slate-100 text-slate-600'}`}>
                        <DynamicIcon name="MapPin" size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Headquarters Coordinates</p>
                        <p className={`text-xs font-bold leading-relaxed ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>{config.address}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form column */}
                <div className={`p-6 md:p-8 ${config.layoutStyle === 'bold_neo' ? 'border-3 border-slate-900 rounded-xl shadow-[4px_4px_0px_rgba(15,23,42,1)] bg-white' : isDark ? 'rounded-3xl border border-zinc-800 bg-zinc-900/60 text-zinc-150 backdrop-blur-md shadow-lg shadow-black/10' : 'rounded-3xl border border-slate-100 bg-slate-50/70'}`}>
                  <h3 className={`font-extrabold text-sm tracking-tight mb-4 ${isDark ? 'text-zinc-100' : 'text-slate-900'}`}>Request Free Growth Consultation</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className={`block text-[10px] font-extrabold uppercase mb-1.5 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Company Owner/Manager Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e)=>setFormData({...formData, name: e.target.value})}
                        className={`w-full px-3 py-2 text-xs rounded-xl border ${isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-100 focus:outline-none focus:border-emerald-500' : 'bg-white border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-900/10'}`} 
                        placeholder="e.g. Gaurav Shinde"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={`block text-[10px] font-extrabold uppercase mb-1.5 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e)=>setFormData({...formData, email: e.target.value})}
                          className={`w-full px-3 py-2 text-xs rounded-xl border ${isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-100 focus:outline-none focus:border-emerald-500' : 'bg-white border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-900/10'}`} 
                          placeholder="e.g. gaurav@marketops.in"
                        />
                      </div>
                      <div>
                        <label className={`block text-[10px] font-extrabold uppercase mb-1.5 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Contact Phone</label>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e)=>setFormData({...formData, phone: e.target.value})}
                          className={`w-full px-3 py-2 text-xs rounded-xl border ${isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-100 focus:outline-none focus:border-emerald-500' : 'bg-white border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-900/10'}`} 
                          placeholder="e.g. +91 99999 88888"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={`block text-[10px] font-extrabold uppercase mb-1.5 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Selected Primary Area</label>
                      <select 
                        value={formData.service}
                        onChange={(e)=>setFormData({...formData, service: e.target.value})}
                        className={`w-full px-3 py-2 text-xs rounded-xl border ${isDark ? 'bg-zinc-950 border-zinc-805 text-zinc-200 focus:outline-none focus:border-emerald-500 font-bold' : 'bg-white border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-900/10 font-semibold'}`}
                      >
                        {activeServices.map(s => (
                          <option key={s.id} value={s.name} className={isDark ? 'bg-zinc-950 text-zinc-200' : 'bg-white text-slate-800'}>{s.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className={`block text-[10px] font-extrabold uppercase mb-1.5 ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Brief Project Scope</label>
                      <textarea
                        rows={3}
                        required
                        value={formData.message}
                        onChange={(e)=>setFormData({...formData, message: e.target.value})}
                        className={`w-full px-3 py-2 text-xs rounded-xl border leading-normal ${isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-100 focus:outline-none focus:border-emerald-500' : 'bg-white border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-900/10'}`} 
                        placeholder="We want to audit our existing local organic footprint..."
                      />
                    </div>

                    <button 
                      type="submit" 
                      className={`w-full py-3 text-xs font-extrabold uppercase shrink-0 text-white ${style.accentBg} ${style.accentBgHover} transition-all ${
                        config.layoutStyle === 'bold_neo' ? 'border-2 border-slate-900 rounded-lg shadow-[2px_2px_0px_rgba(15,23,42,1)]' : config.layoutStyle === 'minimal_elegant' ? 'rounded-none' : 'rounded-xl'
                      }`}
                      id="submit-proposal-btn"
                    >
                      Submit Blueprint Request
                    </button>
                  </form>
                </div>

              </div>
            </div>
          </section>

          {/* Footer - requested to include Policy, Careers, Affiliate, Learning, Mail ID: connect@marketops.in */}
          <footer className={`bg-slate-950 text-slate-400 py-12 mt-auto ${config.layoutStyle === 'bold_neo' ? 'border-t-3 border-slate-900' : isDark ? 'border-t border-zinc-900' : 'border-t border-slate-100'}`}>
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="flex flex-col md:flex-row items-center justify-between border-b border-zinc-900 pb-8 gap-6 text-center md:text-left">
                
                {/* Branding */}
                <div className="flex items-center gap-2.5">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: style.logoBg, color: style.accentText.includes('sky') ? '#0284c7' : '' }}
                  >
                    <DynamicIcon name={config.logoIcon || 'Compass'} className={style.accentText} size={18} />
                  </div>
                  <span className="font-extrabold text-base text-white tracking-tight">{config.businessName}</span>
                </div>

                {/* Policy | Careers | Affiliate | Learning */}
                <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 hover:text-slate-100">
                  {config.footerLinks.map((link) => (
                    <a 
                      key={link.label}
                      href={link.url}
                      className="font-bold text-xs text-slate-400 hover:text-white transition-colors"
                      id={`preview-footer-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Bottom email line & copy tags */}
              <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 text-xs font-semibold text-zinc-650">
                <div className="text-center sm:text-left">
                  <p>© 2026 {config.businessName}. Powered by MarketOps Growth.</p>
                </div>
                <div className="text-center sm:text-right text-[11px] leading-relaxed">
                  <p>Mail ID : <a href={`mailto:${config.email}`} className="text-slate-350 hover:underline">{config.email}</a> <span className="text-zinc-650 block sm:inline sm:ml-1 font-mono">( Business Query )</span></p>
                </div>
              </div>

            </div>
          </footer>

        </div>
      </div>

    </div>
  );
}

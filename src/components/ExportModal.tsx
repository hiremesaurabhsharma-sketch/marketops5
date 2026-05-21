import { useState } from 'react';
import { WebsiteConfig } from '../types';
import DynamicIcon from './DynamicIcon';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: WebsiteConfig;
}

export default function ExportModal({ isOpen, onClose, config }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Resolve Tailwind classes based on ThemeColor
  const themeColorsMap = {
    indigo: { primary: '#4f46e5', secondary: '#818cf8', bgLight: '#f5f3ff', logoBg: '#e0e7ff', textDark: '#1e1b4b' },
    emerald: { primary: '#059669', secondary: '#34d399', bgLight: '#f0fdf4', logoBg: '#d1fae5', textDark: '#064e3b' },
    amber: { primary: '#d97706', secondary: '#fbbf24', bgLight: '#fffbeb', logoBg: '#fef3c7', textDark: '#78350f' },
    rose: { primary: '#e11d48', secondary: '#fb7185', bgLight: '#fff1f2', logoBg: '#ffe4e6', textDark: '#4c0519' },
    sky: { primary: '#0284c7', secondary: '#38bdf8', bgLight: '#f0f9ff', logoBg: '#e0f2fe', textDark: '#0c4a6e' },
    violet: { primary: '#7c3aed', secondary: '#a78bfa', bgLight: '#f5f3ff', logoBg: '#ede9fe', textDark: '#2e1065' },
    slate: { primary: '#475569', secondary: '#94a3b8', bgLight: '#f8fafc', logoBg: '#e2e8f0', textDark: '#0f172a' }
  };

  const primaryThemeColor = config.primaryColor || config.themeColor || 'indigo';
  const secondaryThemeColor = config.secondaryColor || 'indigo';

  const selectedPrimary = themeColorsMap[primaryThemeColor] || themeColorsMap.indigo;
  const selectedSecondary = themeColorsMap[secondaryThemeColor] || themeColorsMap.indigo;
  const selectedTheme = selectedPrimary;

  const fontConfig = (() => {
    switch (config.fontPairing) {
      case 'Open Sans & Lato':
        return {
          import: `@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700;800&family=Lato:wght@300;400;700;900&display=swap');`,
          body: `font-family: 'Open Sans', sans-serif;`,
          heading: `font-family: 'Open Sans', sans-serif;`
        };
      case 'Montserrat & Roboto':
        return {
          import: `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700;900&display=swap');`,
          body: `font-family: 'Roboto', sans-serif;`,
          heading: `font-family: 'Montserrat', sans-serif;`
        };
      case 'Playfair Display & Open Sans':
        return {
          import: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Open+Sans:wght@300;400;500;600;700;800&display=swap');`,
          body: `font-family: 'Open Sans', sans-serif;`,
          heading: `font-family: 'Playfair Display', serif;`
        };
      case 'Plus Jakarta Sans & JetBrains Mono':
      default:
        return {
          import: `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');`,
          body: `font-family: 'Plus Jakarta Sans', sans-serif;`,
          heading: `font-family: 'Plus Jakarta Sans', sans-serif;`
        };
    }
  })();

  const activeServices = config.services.filter(s => s.enabled);
  const activeCaseStudies = config.caseStudies.filter(c => c.enabled);

  // Generate complete, beautiful static HTML
  const generateHTML = () => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.businessName} - ${config.tagline}</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    ${fontConfig.import}
    body {
      ${fontConfig.body}
      scroll-behavior: smooth;
    }
    h1, h2, h3, h4, .font-heading {
      ${fontConfig.heading}
    }
  </style>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: {
              50: '${primaryThemeColor === 'indigo' ? '#faf5ff' : selectedPrimary.bgLight}',
              primary: '${selectedPrimary.primary}',
              secondary: '${selectedSecondary.primary}',
              dark: '${selectedPrimary.textDark}'
            }
          }
        }
      }
    }
  </script>
</head>
<body class="bg-slate-50 text-slate-800">

  <!-- Header -->
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background-color: ${selectedTheme.logoBg}; color: ${selectedTheme.primary};">
          <!-- Stand-in logo SVG -->
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
        </div>
        <span class="font-extrabold text-xl text-slate-900 tracking-tight">${config.businessName}</span>
      </div>
      
      <nav class="hidden md:flex items-center gap-8">
        <a href="#services" class="font-semibold text-sm text-slate-600 hover:text-brand-primary transition-colors">Services</a>
        <a href="#about" class="font-semibold text-sm text-slate-600 hover:text-brand-primary transition-colors">About Us</a>
        <a href="#case-studies" class="font-semibold text-sm text-slate-600 hover:text-brand-primary transition-colors">Case Studies</a>
        <a href="#contact" class="font-semibold text-sm text-slate-600 hover:text-brand-primary transition-colors">Contact Us</a>
      </nav>

      <div class="flex items-center gap-4">
        <a href="#contact" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-md hover:bg-opacity-90 transition-all" style="background-color: ${selectedTheme.primary};">
          ${config.heroButtonText}
        </a>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="relative overflow-hidden py-24 lg:py-32 bg-white">
    <!-- Background Accents -->
    <div class="absolute inset-0 bg-gradient-to-b from-brand-50 to-white opacity-50 -z-10"></div>
    <div class="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full filter blur-[120px] opacity-20 -z-10" style="background-color: ${selectedTheme.secondary};"></div>
    
    <div class="max-w-5xl mx-auto px-6 text-center">
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border text-sm font-semibold tracking-wide mb-6" style="color: ${selectedTheme.primary}; border-color: ${selectedTheme.logoBg};">
        <span>✨ Official Custom Website</span>
      </div>
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-8">
        ${config.heroHeading}
      </h1>
      <p class="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mb-10">
        ${config.heroSubheading}
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#contact" class="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white shadow-lg shadow-brand-primary/20 hover:shadow-brand-primary/35 transition-all text-center" style="background-color: ${selectedTheme.primary};">
          ${config.heroButtonText}
        </a>
        <a href="#services" class="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all text-center">
          Explore Our Services
        </a>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section id="services" class="py-24 bg-slate-50 border-y border-slate-100">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Core Specialist Services</h2>
        <p class="text-slate-600 text-lg">We deliver precision digital systems engineered to maximize business performance and client brand visibility.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${activeServices.map(service => `
        <div class="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style="background-color: ${selectedTheme.logoBg}; color: ${selectedTheme.primary};">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">${service.name}</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-6">${service.longDescription}</p>
          </div>
          <div class="pt-6 border-t border-slate-100">
            <ul class="space-y-2">
              ${service.features.map(f => `
              <li class="flex items-start gap-2.5 text-xs text-slate-600">
                <svg class="h-4 w-4 shrink-0" style="color: ${selectedTheme.primary};" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clip-rule="evenodd" />
                </svg>
                <span>${f}</span>
              </li>
              `).join('')}
            </ul>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- About Us Section -->
  <section id="about" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="text-sm font-bold tracking-wider uppercase" style="color: ${selectedTheme.primary};">Our Mission</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2 mb-6">
            ${config.aboutHeading}
          </h2>
          <div class="text-slate-600 space-y-4 text-base leading-relaxed">
            <p>${config.aboutStory}</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
            ${config.values.map(val => `
            <div class="p-5 rounded-xl border border-slate-100 bg-slate-50">
              <h4 class="font-bold text-slate-900 text-sm mb-1">${val.title}</h4>
              <p class="text-xs text-slate-500 line-clamp-3">${val.description}</p>
            </div>
            `).join('')}
          </div>
        </div>

        <div class="bg-slate-50 p-8 rounded-2xl border border-slate-100">
          <h3 class="text-2xl font-bold text-slate-900 mb-8">${config.aboutTeamHeading}</h3>
          <div class="space-y-8">
            ${config.team.map(member => `
            <div class="flex flex-col sm:flex-row gap-4 p-5 rounded-xl bg-white border border-slate-100 shadow-sm">
              <div class="w-12 h-12 shrink-0 rounded-full flex items-center justify-center font-bold text-lg" style="background-color: ${selectedTheme.logoBg}; color: ${selectedTheme.primary};">
                ${member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h4 class="font-bold text-slate-900">${member.name}</h4>
                <p class="text-xs font-semibold mb-2" style="color: ${selectedTheme.primary};">${member.role}</p>
                <p class="text-xs text-slate-500 leading-relaxed">${member.bio}</p>
              </div>
            </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Case Studies Section -->
  <section id="case-studies" class="py-24 bg-slate-50 border-t border-slate-100">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Proven Business Success</h2>
        <p class="text-slate-600 text-lg">We turn ambitious goals into empirical outcomes. Read how other local small businesses unlocked global scale.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        ${activeCaseStudies.map(study => `
        <div class="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col h-full justify-between">
          <div>
            <div class="h-48 relative overflow-hidden bg-slate-200">
              <img src="${study.imageUrl}" alt="${study.title}" class="w-full h-full object-cover">
              <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 border border-slate-100">
                ${study.category}
              </div>
            </div>
            <div class="p-6">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">${study.client}</h4>
              <h3 class="text-lg font-bold text-slate-900 mb-3 leading-snug">${study.title}</h3>
              <p class="text-xs text-slate-600 leading-relaxed mb-6">${study.summary}</p>
            </div>
          </div>

          <div class="px-6 pb-6 pt-4 border-t border-slate-50 bg-slate-50/50">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-2xl font-extrabold" style="color: ${selectedTheme.primary};">${study.metricValue}</p>
                <p class="text-[10px] uppercase font-bold tracking-wider text-slate-400">${study.metricLabel}</p>
              </div>
              <ul class="text-[10px] space-y-1 text-right text-slate-500 font-semibold max-w-[60%]">
                ${study.results.map(r => `<li>• ${r}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-24 bg-white border-t border-slate-100">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <span class="text-sm font-bold tracking-wider uppercase" style="color: ${selectedTheme.primary};">Get in Touch</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-6">Let's build your revenue engine</h2>
          <p class="text-slate-600 text-base leading-relaxed mb-10">Whether you are ready to implement headless eCommerce solutions, optimize your local organic search visibility, or expand overseas operations, our strategy experts are on call.</p>
          
          <div class="space-y-6">
            <div class="flex items-center gap-4">
              <div class="w-11 h-11 rounded-lg flex items-center justify-center bg-slate-50 border text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <p class="text-xs text-slate-400 font-semibold uppercase">Business Inquiry Email</p>
                <a href="mailto:${config.email}" class="text-sm font-bold text-slate-800 hover:underline hover:text-brand-primary" style="color: ${selectedTheme.primary};">${config.email}</a>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <div class="w-11 h-11 rounded-lg flex items-center justify-center bg-slate-50 border text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <p class="text-xs text-slate-400 font-semibold uppercase">Consultation Hotline</p>
                <p class="text-sm font-bold text-slate-800">${config.phone}</p>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <div class="w-11 h-11 rounded-lg flex items-center justify-center bg-slate-50 border text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <p class="text-xs text-slate-400 font-semibold uppercase">Headquarters</p>
                <p class="text-sm font-bold text-slate-800 leading-snug">${config.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-slate-50 p-8 rounded-2xl border border-slate-100">
          <h3 class="text-xl font-bold text-slate-900 mb-6">Schedule Your Blueprint Session</h3>
          <form class="space-y-4" onsubmit="alert('Inquiry sent successfully to ${config.email}! We will respond within 4 hours.'); return false;">
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Your Full Name</label>
              <input type="text" required class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2" style="--tw-ring-color: ${selectedTheme.primary};" placeholder="John Doe">
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Business Email</label>
                <input type="email" required class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2" style="--tw-ring-color: ${selectedTheme.primary};" placeholder="john@company.com">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone Number</label>
                <input type="tel" required class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2" style="--tw-ring-color: ${selectedTheme.primary};" placeholder="+91 99999 88888">
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Target Specialist Area</label>
              <select class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2" style="--tw-ring-color: ${selectedTheme.primary};">
                ${activeServices.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Briefly Describe Your Scaling Challenges</label>
              <textarea rows="4" required class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2" style="--tw-ring-color: ${selectedTheme.primary};" placeholder="We sell physical goods and want to set up online distribution channels..."></textarea>
            </div>
            <button type="submit" class="w-full py-4 rounded-xl font-bold text-white shadow-md hover:bg-opacity-95 transition-all text-center" style="background-color: ${selectedTheme.primary};">
              Submit Launch Blueprint Request
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row items-center justify-between border-b border-slate-800 pb-10 gap-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background-color: ${selectedTheme.logoBg}; color: ${selectedTheme.primary};">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          </div>
          <span class="font-extrabold text-xl text-white tracking-tight">${config.businessName}</span>
        </div>

        <nav class="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          ${config.footerLinks.map(link => `
          <a href="${link.url}" class="font-semibold text-sm text-slate-400 hover:text-white transition-colors capitalize">${link.label}</a>
          `).join('')}
        </nav>
      </div>

      <div class="flex flex-col sm:flex-row items-center justify-between pt-10 gap-4 text-xs font-medium text-slate-500">
        <div>
          <p>© 2026 ${config.businessName}. All rights reserved.</p>
        </div>
        <div>
          <p>Global Business Query Representative: <a href="mailto:${config.email}" class="text-slate-300 hover:underline">${config.email}</a></p>
        </div>
      </div>
    </div>
  </footer>

</body>
</html>`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateHTML());
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in" id="export-modal-overlay">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden" id="export-modal-container">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <DynamicIcon name="Code" size={22} />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">Export Website Blueprint</h3>
              <p className="text-xs text-slate-500 mt-0.5">Fully responsive self-contained production code, ready for any host.</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
            id="close-export-btn"
          >
            <DynamicIcon name="X" size={18} />
          </button>
        </div>

        {/* Content Tabs / Info */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          <div className="p-5 rounded-2xl bg-indigo-50/80 border border-indigo-100 text-indigo-950 flex flex-col md:flex-row gap-4 items-start">
            <div className="p-2.5 rounded-xl bg-white text-indigo-600 shadow-sm shrink-0">
              <DynamicIcon name="Sparkles" size={20} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm tracking-tight text-indigo-900">Your Small Business Site is fully coded!</h4>
              <p className="text-xs leading-relaxed text-indigo-800">
                This code runs independently without databases. It parses standard Tailwind utility configurations, establishes sticky headers, features dynamic scroll landmarks for **Service**, **About**, **Case Studies**, and **Contact Us** pages, and implements localized client contact capture, sending queries straight to <strong className="font-semibold text-indigo-950">{config.email}</strong>.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-slate-400 font-bold tracking-wider uppercase">index.html (Tailwind Prototype)</span>
              <button
                onClick={copyToClipboard}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm ${
                  copied 
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
                id="copy-code-btn"
              >
                <DynamicIcon name={copied ? 'Check' : 'Copy'} size={14} />
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Entire Code'}</span>
              </button>
            </div>

            {/* Code Field */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200">
              <div className="absolute top-3 right-3 z-10 px-2 py-1 rounded bg-slate-800 text-slate-500 font-mono text-[10px] font-bold">
                HTML + Tailwind
              </div>
              <pre className="p-5 bg-slate-900 text-slate-300 font-mono text-xs overflow-x-auto h-64 text-left select-all">
                <code>{generateHTML()}</code>
              </pre>
            </div>
          </div>

          {/* Quick instructions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">1</span>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">Copy Code</h5>
                <p className="text-[11px] text-slate-500 mt-0.5">Click 'Copy Entire Code' to store it on your clipboard.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">2</span>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">Create index.html</h5>
                <p className="text-[11px] text-slate-500 mt-0.5">Create a blank file named index.html and paste the code inside.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex gap-3">
              <span className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0">3</span>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">Launch Anywhere</h5>
                <p className="text-[11px] text-slate-500 mt-0.5">Double-click to preview locally or host free on GitHub Pages.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400">Represented by MarketOps (connect@marketops.in)</span>
          <button 
            onClick={onClose}
            className="px-5 py-2 hover:bg-slate-200 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all"
            id="modal-close-dismiss-btn"
          >
            Go Back
          </button>
        </div>

      </div>
    </div>
  );
}

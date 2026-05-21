import { useState } from 'react';
import { WebsiteConfig, ThemeColor, LayoutStyle, SubmittedLead, ServiceItem, TeamMember, CaseStudyItem, FontPairing } from '../types';
import DynamicIcon from './DynamicIcon';

interface BuilderControlPanelProps {
  config: WebsiteConfig;
  onChangeConfig: (newConfig: WebsiteConfig) => void;
  leads: SubmittedLead[];
  onUpdateLeadStatus: (leadId: string, status: 'new' | 'contacted' | 'archived') => void;
  onClearLeads: () => void;
  onTriggerExport: () => void;
}

type TabKey = 'brand' | 'services' | 'about' | 'cases' | 'contact' | 'leads';

export default function BuilderControlPanel({
  config,
  onChangeConfig,
  leads,
  onUpdateLeadStatus,
  onClearLeads,
  onTriggerExport
}: BuilderControlPanelProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('brand');
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editingCaseId, setEditingCaseId] = useState<string | null>(null);

  // Helper to change nested fields
  const updateField = (path: string, value: any) => {
    onChangeConfig({
      ...config,
      [path]: value
    });
  };

  const handleServiceToggle = (id: string) => {
    const updatedServices = config.services.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled } : s
    );
    updateField('services', updatedServices);
  };

  const handleUpdateServiceField = (serviceId: string, field: keyof ServiceItem, value: any) => {
    const updatedServices = config.services.map(s => 
      s.id === serviceId ? { ...s, [field]: value } : s
    );
    updateField('services', updatedServices);
  };

  const handleUpdateCaseField = (caseId: string, field: keyof CaseStudyItem, value: any) => {
    const updatedCases = config.caseStudies.map(c => 
      c.id === caseId ? { ...c, [field]: value } : c
    );
    updateField('caseStudies', updatedCases);
  };

  const handleCaseToggle = (id: string) => {
    const updatedCases = config.caseStudies.map(c => 
      c.id === id ? { ...c, enabled: !c.enabled } : c
    );
    updateField('caseStudies', updatedCases);
  };

  const handleUpdateTeamMember = (id: string, field: keyof TeamMember, value: string) => {
    const updatedTeam = config.team.map(t => 
      t.id === id ? { ...t, [field]: value } : t
    );
    updateField('team', updatedTeam);
  };

  const colorOptions: { value: ThemeColor; label: string; class: string }[] = [
    { value: 'indigo', label: 'Indigo Accent', class: 'bg-indigo-600' },
    { value: 'emerald', label: 'Emerald Mint', class: 'bg-emerald-600' },
    { value: 'amber', label: 'Sunset Amber', class: 'bg-amber-600' },
    { value: 'rose', label: 'Vibrant Rose', class: 'bg-rose-600' },
    { value: 'sky', label: 'Ocean Sky', class: 'bg-sky-500' },
    { value: 'violet', label: 'Mystic Violet', class: 'bg-violet-600' },
    { value: 'slate', label: 'Slate Corporate', class: 'bg-slate-600' }
  ];

  const layoutOptions: { value: LayoutStyle; label: string; desc: string; icon: string }[] = [
    { value: 'modern_bento', label: 'Modern Bento Grid', desc: 'Sleek dark borders, dense data, and dynamic content cards.', icon: 'LayoutGrid' },
    { value: 'minimal_elegant', label: 'Minimalist Editorial', desc: 'Plentiful white space, slim fine strokes, and clean typography.', icon: 'Layers' },
    { value: 'bold_neo', label: 'High Contrast Bold', desc: 'Chubby solid borders, saturated banners, and premium tracking.', icon: 'Sparkle' }
  ];

  const fontPairingOptions: { value: FontPairing; label: string; desc: string; sample: string }[] = [
    { value: 'Plus Jakarta Sans & JetBrains Mono', label: 'Jakarta & JetBrains', desc: 'Modern Bento (Geometric sans paired with custom monospaced code elements)', sample: 'Acme Corp.' },
    { value: 'Open Sans & Lato', label: 'Open Sans & Lato', desc: 'Clean & Modern (Soft structural curves with readable body hierarchy)', sample: 'DTC scale.' },
    { value: 'Montserrat & Roboto', label: 'Montserrat & Roboto', desc: 'Bold & Striking (Urban high-contrast headlines and clean text)', sample: 'AUDIT NOW.' },
    { value: 'Playfair Display & Open Sans', label: 'Playfair Display & Open Sans', desc: 'Elegant Editorial (Refined custom serif and high-legibility layout)', sample: 'Organic growth.' }
  ];

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200" id="builder-control-panel-container">
      
      {/* Upper header */}
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white font-black text-sm tracking-tight shadow-sm">
            <span>MO</span>
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 text-sm tracking-tight">MarketOps Builder</h1>
            <p className="text-[10px] font-mono text-slate-400 font-bold tracking-widest uppercase">Version 1.4 Stable</p>
          </div>
        </div>
        <button 
          onClick={onTriggerExport}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm shadow-slate-950/10 transition-all"
          id="export-trigger-btn"
        >
          <DynamicIcon name="Code" size={13} />
          <span>Export Site</span>
        </button>
      </div>

      {/* Tabs list navigation */}
      <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-none shrink-0" id="tabs-navigation">
        {(['brand', 'services', 'about', 'cases', 'contact', 'leads'] as const).map(tab => {
          const tabLabelMap: Record<TabKey, string> = {
            brand: 'Design',
            services: 'Services',
            about: 'About',
            cases: 'Case Studies',
            contact: 'Contact Us',
            leads: 'Leads'
          };
          const tabIconMap: Record<TabKey, string> = {
            brand: 'Palette',
            services: 'ShoppingBag',
            about: 'Users',
            cases: 'TrendingUp',
            contact: 'Phone',
            leads: 'Inbox'
          };
          const isActive = activeTab === tab;
          const isLeadTab = tab === 'leads';
          const newLeadsCount = leads.filter(l => l.status === 'new').length;

          return (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setEditingServiceId(null);
                setEditingCaseId(null);
              }}
              className={`flex-1 py-3 px-3 text-center border-b-2 font-bold text-xs transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
                isActive 
                  ? 'border-slate-900 text-slate-900 bg-slate-50/50' 
                  : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50/20'
              }`}
              id={`tab-btn-${tab}`}
            >
              <DynamicIcon name={tabIconMap[tab]} size={13} className={isActive ? 'text-slate-900' : 'text-slate-400'} />
              <span>{tabLabelMap[tab]}</span>
              {isLeadTab && newLeadsCount > 0 && (
                <span className="w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-black shrink-0 animate-pulse">
                  {newLeadsCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Scrollable control workspace */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6" id="builder-control-body">
        
        {/* TAB 1: DESIGN & BRANDING */}
        {activeTab === 'brand' && (
          <div className="space-y-6 animate-fade-in" id="panel-design-branding">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm tracking-tight mb-1">Visual Identity</h3>
              <p className="text-[11px] text-slate-400">Configure core themes, color palettes, and global layout frameworks.</p>
            </div>

            {/* General Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Business Name</label>
                <input 
                  type="text" 
                  value={config.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-slate-800 border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 text-xs font-semibold"
                  placeholder="e.g. MarketOps Global"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Business Tagline</label>
                <input 
                  type="text" 
                  value={config.tagline}
                  onChange={(e) => updateField('tagline', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-slate-800 border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 text-xs font-semibold"
                  placeholder="e.g. Scaling organic outreach"
                />
              </div>
            </div>

            {/* Color Accent Picker - Primary and Secondary */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase">Primary Theme Color</label>
                <div className="grid grid-cols-4 gap-2">
                  {colorOptions.map((opt) => {
                    const isSelected = config.primaryColor === opt.value || config.themeColor === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => {
                          onChangeConfig({
                            ...config,
                            themeColor: opt.value,
                            primaryColor: opt.value
                          });
                        }}
                        className={`p-2 rounded-xl border text-center transition-all ${
                          isSelected 
                            ? 'border-slate-900 bg-slate-50 shadow-sm' 
                            : 'border-slate-100 hover:border-slate-200 bg-white'
                        }`}
                        id={`primary-color-picker-${opt.value}`}
                      >
                        <div className={`w-5 h-5 rounded-full mx-auto ${opt.class} shadow-inner mb-1`} />
                        <span className="text-[9px] font-bold text-slate-600 block truncate">{opt.label.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase">Secondary Theme Color</label>
                <div className="grid grid-cols-4 gap-2">
                  {colorOptions.map((opt) => {
                    const isSelected = config.secondaryColor === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => updateField('secondaryColor', opt.value)}
                        className={`p-2 rounded-xl border text-center transition-all ${
                          isSelected 
                            ? 'border-slate-900 bg-slate-50 shadow-sm' 
                            : 'border-slate-100 hover:border-slate-200 bg-white'
                        }`}
                        id={`secondary-color-picker-${opt.value}`}
                      >
                        <div className={`w-5 h-5 rounded-full mx-auto ${opt.class} shadow-inner mb-1`} />
                        <span className="text-[9px] font-bold text-slate-600 block truncate">{opt.label.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Typography & Font Pairings Choice */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-500 uppercase">Font Pairing Archetype</label>
              <div className="space-y-2">
                {fontPairingOptions.map((opt) => {
                  const isSelected = config.fontPairing === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => updateField('fontPairing', opt.value)}
                      className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-all ${
                        isSelected 
                          ? 'border-slate-900 bg-slate-900 text-white shadow-md' 
                          : 'border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-800'
                      }`}
                      id={`font-picker-${opt.value.replace(/\s+/g, '-').toLowerCase()}`}
                    >
                      <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-white/10 text-white' : 'bg-white text-slate-600 shadow-sm border border-slate-100'}`}>
                        <DynamicIcon name="Type" size={15} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-extrabold text-xs tracking-tight">{opt.label}</h4>
                          <span className={`text-[8px] font-mono leading-none ${isSelected ? 'text-zinc-400' : 'text-slate-400'}`}>{opt.sample}</span>
                        </div>
                        <p className={`text-[10px] leading-relaxed mt-0.5 ${isSelected ? 'text-white/60' : 'text-slate-400'}`}>{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout Style Choice */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-500 uppercase">Layout Archetype</label>
              <div className="space-y-2">
                {layoutOptions.map((layer) => {
                  const isSelected = config.layoutStyle === layer.value;
                  return (
                    <button
                      key={layer.value}
                      onClick={() => updateField('layoutStyle', layer.value)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all ${
                        isSelected 
                          ? 'border-slate-900 bg-slate-900 text-white shadow-md' 
                          : 'border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-800'
                      }`}
                      id={`layout-picker-${layer.value}`}
                    >
                      <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-white/10 text-white' : 'bg-white text-slate-600 shadow-sm border border-slate-100'}`}>
                        <DynamicIcon name={layer.icon} size={15} />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-xs tracking-tight">{layer.label}</h4>
                        <p className={`text-[10px] leading-relaxed mt-0.5 ${isSelected ? 'text-white/60' : 'text-slate-400'}`}>{layer.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hero Tuning */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div>
                <h4 className="font-extrabold text-slate-900 text-xs tracking-tight">Main Hero Presentation</h4>
                <p className="text-[10px] text-slate-400">Configure headings & landing actions representing your product.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Headline Heading</label>
                <textarea 
                  rows={2}
                  value={config.heroHeading}
                  onChange={(e) => updateField('heroHeading', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-slate-800 border border-slate-200 bg-white text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sub-heading Body</label>
                <textarea 
                  rows={3}
                  value={config.heroSubheading}
                  onChange={(e) => updateField('heroSubheading', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-slate-800 border border-slate-200 bg-white text-xs font-semibold leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Call to Action Button Label</label>
                <input 
                  type="text" 
                  value={config.heroButtonText}
                  onChange={(e) => updateField('heroButtonText', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-slate-800 border border-slate-200 bg-white text-xs font-semibold"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SPECIALIST SERVICES (6 Core Services Requested) */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fade-in" id="panel-services">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">Core Small-Biz Services</h3>
                <span className="text-[10px] font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                  {config.services.filter(s => s.enabled).length} Enabled
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">The 6 standard pillars configured for client visibility. Deactivate or edit specific details.</p>
            </div>

            {editingServiceId === null ? (
              <div className="space-y-2.5">
                {config.services.map((service) => (
                  <div 
                    key={service.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                      service.enabled 
                        ? 'border-slate-100 bg-white shadow-sm' 
                        : 'border-slate-100 bg-slate-50/70 opacity-70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button 
                        onClick={() => handleServiceToggle(service.id)}
                        className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                          service.enabled 
                            ? 'bg-slate-900 border-slate-900 text-white' 
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                        id={`toggle-service-${service.id}`}
                      >
                        {service.enabled && <DynamicIcon name="Check" size={11} />}
                      </button>
                      
                      <div className="min-w-0 text-left">
                        <h4 className="font-bold text-slate-900 text-xs truncate">{service.name}</h4>
                        <p className="text-[9px] text-slate-400 truncate">{service.shortDescription}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setEditingServiceId(service.id)}
                        className="p-1 px-2 text-[10px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1"
                        id={`edit-service-btn-${service.id}`}
                      >
                        <DynamicIcon name="Edit3" size={10} />
                        <span>Edit</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Service Inner Edit Drawer
              (() => {
                const s = config.services.find(item => item.id === editingServiceId);
                if (!s) return null;
                return (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold font-mono text-slate-400 tracking-wider uppercase">Editing Service Column</span>
                      <button 
                        onClick={() => setEditingServiceId(null)}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
                      >
                        <DynamicIcon name="X" size={12} />
                        <span>Cancel</span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Service Title Name</label>
                      <input 
                        type="text"
                        value={s.name}
                        onChange={(e) => handleUpdateServiceField(s.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Grid Description</label>
                      <textarea 
                        rows={3}
                        value={s.longDescription}
                        onChange={(e) => handleUpdateServiceField(s.id, 'longDescription', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium leading-relaxed"
                      />
                    </div>

                    {/* Features checklist edit block */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-slate-400 uppercase">Features Highlights</label>
                      <div className="space-y-1.5">
                        {s.features.map((feature, idx) => (
                          <input 
                            key={idx}
                            type="text"
                            value={feature}
                            onChange={(e) => {
                              const updatedSub = [...s.features];
                              updatedSub[idx] = e.target.value;
                              handleUpdateServiceField(s.id, 'features', updatedSub);
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[11px] font-medium"
                          />
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setEditingServiceId(null)}
                      className="w-full py-2 bg-slate-900 text-white rounded-lg text-xs font-bold transition-all hover:bg-slate-800"
                    >
                      Apply & Save Changes
                    </button>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* TAB 3: ABOUT TEAM & CORE VALUES */}
        {activeTab === 'about' && (
          <div className="space-y-6 animate-fade-in" id="panel-about">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">Biography Story & Values</h3>
              <p className="text-[11px] text-slate-400 mt-1">Configure company legacy stats, core philosophies, and founders info.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">About Us Page Heading</label>
                <input 
                  type="text" 
                  value={config.aboutHeading}
                  onChange={(e) => updateField('aboutHeading', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Company Story Narrative</label>
                <textarea 
                  rows={4}
                  value={config.aboutStory}
                  onChange={(e) => updateField('aboutStory', e.target.value)}
                  className="w-full px-3 py-2 text-xs font-medium leading-relaxed rounded-xl border border-slate-200 bg-white"
                />
              </div>
            </div>

            {/* Team builder fields */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <h4 className="font-extrabold text-slate-900 text-xs tracking-tight">Enterprise Leaders ({config.team.length})</h4>
              <div className="space-y-4">
                {config.team.map((member) => (
                  <div key={member.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 space-y-3">
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-black shrink-0">
                        {member.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div className="w-full space-y-2">
                        <input 
                          type="text" 
                          value={member.name}
                          onChange={(e) => handleUpdateTeamMember(member.id, 'name', e.target.value)}
                          className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-extrabold"
                          placeholder="Member Name"
                        />
                        <input 
                          type="text" 
                          value={member.role}
                          onChange={(e) => handleUpdateTeamMember(member.id, 'role', e.target.value)}
                          className="w-full px-2 py-1 bg-white border border-slate-100 rounded text-[10px] font-bold text-slate-500"
                          placeholder="Role Designation"
                        />
                      </div>
                    </div>
                    <textarea 
                      rows={2}
                      value={member.bio}
                      onChange={(e) => handleUpdateTeamMember(member.id, 'bio', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-[10px] leading-relaxed text-slate-600"
                      placeholder="Short bio highlights."
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CASE STUDIES */}
        {activeTab === 'cases' && (
          <div className="space-y-6 animate-fade-in" id="panel-cases-work">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">Case Study Portfolios</h3>
                <span className="text-[10px] font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                  {config.caseStudies.filter(c => c.enabled).length} Enabled
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Configure historical client projects, metrics, and outcomes.</p>
            </div>

            {editingCaseId === null ? (
              <div className="space-y-2.5">
                {config.caseStudies.map((cs) => (
                  <div 
                    key={cs.id}
                    className={`p-3 border flex items-center justify-between gap-3 transition-all ${
                      cs.enabled 
                        ? 'border-slate-100 bg-white shadow-sm' 
                        : 'border-slate-100 bg-slate-50/70 opacity-70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button 
                        onClick={() => handleCaseToggle(cs.id)}
                        className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                          cs.enabled 
                            ? 'bg-slate-900 border-slate-900 text-white' 
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                        id={`toggle-case-${cs.id}`}
                      >
                        {cs.enabled && <DynamicIcon name="Check" size={11} />}
                      </button>
                      <div className="min-w-0 text-left">
                        <h4 className="font-bold text-slate-900 text-xs truncate">{cs.client}</h4>
                        <p className="text-[9px] text-slate-400 truncate">{cs.title}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setEditingCaseId(cs.id)}
                      className="p-1 px-2 transform text-[10px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1 shrink-0"
                    >
                      <DynamicIcon name="Edit3" size={10} />
                      <span>Edit</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              // Case Study Edit details
              (() => {
                const c = config.caseStudies.find(item => item.id === editingCaseId);
                if (!c) return null;
                return (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4 text-left">
                    <div className="flex items-center justify-between border-b pb-2">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Edit Case Detail</span>
                      <button 
                        onClick={() => setEditingCaseId(null)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1"
                      >
                        <DynamicIcon name="X" size={12} />
                        <span>Cancel</span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Client Business Name</label>
                      <input 
                        type="text"
                        value={c.client}
                        onChange={(e) => handleUpdateCaseField(c.id, 'client', e.target.value)}
                        className="w-full px-3 py-1.5 rounded bg-white border border-slate-200 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Headline Case Study Title</label>
                      <input 
                        type="text"
                        value={c.title}
                        onChange={(e) => handleUpdateCaseField(c.id, 'title', e.target.value)}
                        className="w-full px-3 py-1.5 rounded bg-white border border-slate-200 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Key Impact Metric</label>
                        <input 
                          type="text"
                          value={c.metricValue}
                          onChange={(e) => handleUpdateCaseField(c.id, 'metricValue', e.target.value)}
                          className="w-full px-3 py-1.5 rounded bg-white border border-slate-200 text-xs font-bold text-slate-900"
                          placeholder="e.g. +140%"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Metric Description</label>
                        <input 
                          type="text"
                          value={c.metricLabel}
                          onChange={(e) => handleUpdateCaseField(c.id, 'metricLabel', e.target.value)}
                          className="w-full px-3 py-1.5 rounded bg-white border border-slate-200 text-xs text-slate-500"
                          placeholder="e.g. ROAS Growth"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Summary Description</label>
                      <textarea 
                        rows={3}
                        value={c.summary}
                        onChange={(e) => handleUpdateCaseField(c.id, 'summary', e.target.value)}
                        className="w-full px-3 py-1.5 rounded bg-white border border-slate-200 text-xs leading-relaxed"
                      />
                    </div>

                    <button
                      onClick={() => setEditingCaseId(null)}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all"
                    >
                      Save Case Studies
                    </button>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* TAB 5: CONTACT INFORMATION */}
        {activeTab === 'contact' && (
          <div className="space-y-6 animate-fade-in" id="panel-contact">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">Contact Channels</h3>
              <p className="text-[11px] text-slate-400 mt-1">Configure global contact headers, business coordinates, and query email targets.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Business Query Email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 shrink-0">
                    <DynamicIcon name="Mail" size={13} />
                  </span>
                  <input 
                    type="email" 
                    value={config.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white"
                    placeholder="connect@marketops.in"
                  />
                </div>
                <p className="text-[9px] text-amber-600 bg-amber-50 rounded px-2 py-1 mt-1 font-semibold leading-relaxed">
                  ⚠️ Note: Per user instruction, the footer should highlight the email <strong className="font-bold">connect@marketops.in</strong>. Updates here modify both contact page & footer.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number Helpline</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <DynamicIcon name="Phone" size={13} />
                  </span>
                  <input 
                    type="text" 
                    value={config.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Headquarters Address</label>
                <div className="relative">
                  <span className="absolute top-2.5 left-3 text-slate-400">
                    <DynamicIcon name="MapPin" size={13} />
                  </span>
                  <textarea 
                    rows={2}
                    value={config.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Operating Work Hours</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <DynamicIcon name="Clock" size={13} />
                  </span>
                  <input 
                    type="text" 
                    value={config.hours}
                    onChange={(e) => updateField('hours', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: INBOX LEADS (Submitted from live preview container) */}
        {activeTab === 'leads' && (
          <div className="space-y-6 animate-fade-in" id="panel-leads">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">Lead Inbox Capture</h3>
                {leads.length > 0 && (
                  <button 
                    onClick={onClearLeads}
                    className="text-[10px] font-bold text-rose-600 hover:text-rose-800 transition-colors"
                    id="clear-leads-btn"
                  >
                    Clear All
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Real-time submissions from contact form on preview web frame. Submit a form on the right-hand panel to test lead delivery!</p>
            </div>

            {leads.length === 0 ? (
              <div className="py-12 px-4 rounded-xl border border-dashed border-slate-200 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-slate-50 border flex items-center justify-center text-slate-300 mx-auto">
                  <DynamicIcon name="Inbox" size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-slate-700">No leads captured yet</h4>
                  <p className="text-[10px] text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                    Head to the live-preview contact form, type a query, and click send. It will immediately route and generate a card here.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {leads.map((lead) => {
                  const statusColors = {
                    new: 'bg-rose-100 text-rose-800 border-rose-200',
                    contacted: 'bg-blue-100 text-blue-800 border-blue-200',
                    archived: 'bg-slate-100 text-slate-600 border-slate-200'
                  };

                  return (
                    <div 
                      key={lead.id}
                      className={`p-4 rounded-xl border text-left space-y-3 shadow-sm bg-white transition-all ${
                        lead.status === 'archived' ? 'opacity-60' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-slate-900 text-xs truncate">{lead.name}</h4>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">{lead.submittedAt}</p>
                        </div>
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border tracking-wide uppercase ${statusColors[lead.status]}`}>
                          {lead.status}
                        </span>
                      </div>

                      <div className="space-y-1 text-[10px]">
                        <p className="text-slate-500 font-semibold flex items-center gap-1">
                          <DynamicIcon name="Mail" size={11} />
                          <span>{lead.email}</span>
                        </p>
                        <p className="text-slate-500 font-semibold flex items-center gap-1">
                          <DynamicIcon name="Phone" size={11} />
                          <span>{lead.phone}</span>
                        </p>
                        <p className="text-slate-700 bg-slate-50 px-2 py-1.5 rounded-lg font-bold border border-slate-100 select-all leading-normal mt-1 flex items-center justify-between">
                          <span>Service Target:</span>
                          <span className="text-slate-900 uppercase font-mono tracking-wider">{lead.service}</span>
                        </p>
                      </div>

                      <div className="bg-slate-50 p-2.5 rounded-lg text-xs leading-normal font-medium text-slate-600 border border-slate-50">
                        {lead.message}
                      </div>

                      {/* Status toggle actions */}
                      <div className="flex items-center gap-1.5 justify-end">
                        {lead.status === 'new' && (
                          <button
                            onClick={() => onUpdateLeadStatus(lead.id, 'contacted')}
                            className="text-[9px] font-extrabold px-2.5 py-1 text-blue-600 hover:text-white hover:bg-blue-600 bg-blue-50 border border-blue-100 rounded transition-all"
                          >
                            Mark Actioned
                          </button>
                        )}
                        {lead.status !== 'archived' && (
                          <button
                            onClick={() => onUpdateLeadStatus(lead.id, 'archived')}
                            className="text-[9px] font-extrabold px-2.5 py-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 bg-slate-50 rounded transition-all"
                          >
                            Archive
                          </button>
                        )}
                        {lead.status === 'archived' && (
                          <button
                            onClick={() => onUpdateLeadStatus(lead.id, 'new')}
                            className="text-[9px] font-extrabold px-2.5 py-1 text-emerald-600 hover:text-white hover:bg-emerald-600 bg-emerald-50 rounded transition-all"
                          >
                            Re-Open
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Persistent Builder bottom helper bar */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-[11px] font-mono text-slate-400 shrink-0 select-none">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
          <span>Workspace live</span>
        </span>
        <span>MarketOps © 2026</span>
      </div>

    </div>
  );
}

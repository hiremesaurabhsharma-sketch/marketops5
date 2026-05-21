import { useState, useEffect } from 'react';
import { WebsiteConfig, SubmittedLead } from './types';
import { initialWebsiteConfig } from './initialConfig';
import BuilderControlPanel from './components/BuilderControlPanel';
import PreviewWebsite from './components/PreviewWebsite';
import ExportModal from './components/ExportModal';
import DynamicIcon from './components/DynamicIcon';

// Pre-populate one realistic initial lead so users can see how leads look on mount
const prePopulatedLeads: SubmittedLead[] = [
  {
    id: "lead_init_1",
    name: "Rajesh Kumar",
    email: "rajesh@kumargroup.co",
    phone: "+91 99123 45678",
    service: "Ecommerce Solutions",
    message: "We have two retail organic health food outlets in Delhi and want to launch a monthly snack box subscription model. Can your performance marketing framework handle scale?",
    submittedAt: "2026-05-20 09:12 AM",
    status: "new"
  }
];

export default function App() {
  const [config, setConfig] = useState<WebsiteConfig>(initialWebsiteConfig);
  const [leads, setLeads] = useState<SubmittedLead[]>(prePopulatedLeads);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [activeWorkspacePane, setActiveWorkspacePane] = useState<'edit' | 'preview'>('edit');

  // Lead handling logic
  const handleAddLead = (newLead: Omit<SubmittedLead, 'id' | 'submittedAt' | 'status'>) => {
    const fresh: SubmittedLead = {
      ...newLead,
      id: `lead_${Date.now()}`,
      submittedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('en-US'),
      status: 'new'
    };
    setLeads(prev => [fresh, ...prev]);
  };

  const handleUpdateLeadStatus = (leadId: string, status: 'new' | 'contacted' | 'archived') => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
  };

  const handleClearLeads = () => {
    setLeads([]);
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col text-slate-100 selection:bg-indigo-500 selection:text-white" id="main-applet-root">
      
      {/* Upper Global Editor Bar */}
      <nav className="h-14 bg-slate-950 border-b border-slate-800 px-4 md:px-6 flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <DynamicIcon name="Sparkles" size={15} />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white hidden sm:inline-block">MarketOps Builder Workspace</span>
          <span className="font-bold text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono scale-95 uppercase">
            Small Biz Spec
          </span>
        </div>

        {/* Lead Counters indicator */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
            <DynamicIcon name="Inbox" size={13} className="text-slate-500" />
            <span className="hidden md:inline">Inbox Leads:</span>
            <span className="bg-slate-800 text-white font-mono px-2 py-0.5 rounded font-bold">
              {leads.filter(l => l.status === 'new').length} New
            </span>
          </div>

          <button
            onClick={() => setIsExportOpen(true)}
            className="flex items-center gap-1.5 px-4.5 py-1.5 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
            id="view-html-export-btn"
          >
            <DynamicIcon name="Code" size={13} />
            <span>Show HTML Code</span>
          </button>
        </div>
      </nav>

      {/* Main split work chamber */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Mobile View Toggle Switch */}
        <div className="lg:hidden flex bg-slate-950 border-b border-slate-800 p-2 gap-2 select-none shrink-0" id="mobile-view-tabs">
          <button
            onClick={() => setActiveWorkspacePane('edit')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold font-sans transition-all ${
              activeWorkspacePane === 'edit'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            id="mobile-tab-edit"
          >
            <DynamicIcon name="Palette" size={14} />
            <span>Customize Design</span>
          </button>
          <button
            onClick={() => setActiveWorkspacePane('preview')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold font-sans transition-all ${
              activeWorkspacePane === 'preview'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            id="mobile-tab-preview"
          >
            <DynamicIcon name="Laptop" size={14} />
            <span>Live Web Canvas</span>
          </button>
        </div>

        {/* LEFT COMPONENT COLUMN: Editor Sidebar Controls */}
        <div className={`w-full lg:w-[420px] xl:w-[460px] h-full shrink-0 flex flex-col transition-all duration-300 ${
          activeWorkspacePane === 'edit' ? 'block' : 'hidden lg:block'
        }`}>
          <BuilderControlPanel
            config={config}
            onChangeConfig={setConfig}
            leads={leads}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onClearLeads={handleClearLeads}
            onTriggerExport={() => setIsExportOpen(true)}
          />
        </div>

        {/* RIGHT COMPONENT COLUMN: Live Responsive Prototype frame */}
        <div className={`flex-1 h-full flex flex-col transition-all duration-300 ${
          activeWorkspacePane === 'preview' ? 'block' : 'hidden lg:block'
        }`}>
          <PreviewWebsite
            config={config}
            onAddLead={handleAddLead}
          />
        </div>

      </div>

      {/* Custom Global Copyable static HTML download modal builder */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        config={config}
      />

    </div>
  );
}

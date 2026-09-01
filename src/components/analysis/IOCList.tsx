import React, { useState } from 'react';
import { IocDto, IocType } from '../../types/analysis';
import { useToast } from '../../context/ToastContext';
import { Shield, Copy, Check, Filter, Search } from 'lucide-react';

interface IOCListProps {
  iocs: IocDto[];
}

export const IOCList: React.FC<IOCListProps> = ({ iocs }) => {
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const { success } = useToast();

  if (!iocs || iocs.length === 0) {
    return (
      <div className="glass-card p-6 text-center text-slate-400 text-sm">
        <Shield className="w-8 h-8 text-slate-500 mx-auto mb-2 opacity-50" />
        No distinct threat IOCs were extracted from this submission.
      </div>
    );
  }

  const filteredIocs = iocs.filter((ioc) => {
    const matchesType = selectedType === 'ALL' || ioc.iocType === selectedType;
    const matchesSearch = search === '' || 
      ioc.iocValue.toLowerCase().includes(search.toLowerCase()) || 
      ioc.description.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  const copySingleIoc = (value: string) => {
    navigator.clipboard.writeText(value);
    success(`IOC Copied: ${value}`);
  };

  const copyAllIocs = () => {
    const text = filteredIocs.map(i => `[${i.iocType}] ${i.iocValue} - ${i.description}`).join('\n');
    navigator.clipboard.writeText(text);
    success(`Copied ${filteredIocs.length} IOCs to clipboard`);
  };

  const types: { label: string; value: string }[] = [
    { label: 'All IOCs', value: 'ALL' },
    { label: 'Domains', value: 'DOMAIN' },
    { label: 'URLs', value: 'URL' },
    { label: 'Emails', value: 'EMAIL' },
    { label: 'IPs', value: 'IP' },
  ];

  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-[#1E3A5F] flex flex-wrap items-center justify-between gap-3 bg-[#0C182B]">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <h3 className="font-bold text-slate-100 text-sm">Indicators of Compromise (IOCs)</h3>
          <span className="text-xs font-mono bg-cyan-950/60 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-800/50">
            {iocs.length} detected
          </span>
        </div>

        <button
          onClick={copyAllIocs}
          className="cyber-button-secondary text-xs px-3 py-1.5"
        >
          <Copy className="w-3.5 h-3.5" /> Copy Filtered IOCs
        </button>
      </div>

      {/* Filters and search toolbar */}
      <div className="p-3 bg-[#081220] border-b border-[#1E3A5F]/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {types.map((t) => (
            <button
              key={t.value}
              onClick={() => setSelectedType(t.value)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                selectedType === t.value
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-[#132744]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-48">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search IOCs..."
            className="w-full bg-[#050B14] border border-[#1E3A5F] rounded-md pl-8 pr-3 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* IOC Table */}
      <div className="overflow-x-auto max-h-80">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#091526] text-slate-400 font-mono text-[11px] uppercase tracking-wider sticky top-0">
            <tr>
              <th className="py-2.5 px-4">IOC Type</th>
              <th className="py-2.5 px-4">Indicator Value</th>
              <th className="py-2.5 px-4">Context / Description</th>
              <th className="py-2.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E3A5F]/50 font-mono">
            {filteredIocs.map((ioc, idx) => (
              <tr key={idx} className="hover:bg-[#132744]/40 transition-colors group">
                <td className="py-2.5 px-4 shrink-0">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    ioc.iocType === 'DOMAIN' ? 'bg-purple-950/60 text-purple-300 border-purple-800/50' :
                    ioc.iocType === 'URL' ? 'bg-rose-950/60 text-rose-300 border-rose-800/50' :
                    ioc.iocType === 'EMAIL' ? 'bg-cyan-950/60 text-cyan-300 border-cyan-800/50' :
                    'bg-blue-950/60 text-blue-300 border-blue-800/50'
                  }`}>
                    {ioc.iocType}
                  </span>
                </td>
                <td className="py-2.5 px-4 font-semibold text-slate-200 break-all select-all">
                  {ioc.iocValue}
                </td>
                <td className="py-2.5 px-4 font-sans text-slate-400 text-xs">
                  {ioc.description}
                </td>
                <td className="py-2.5 px-4 text-right">
                  <button
                    onClick={() => copySingleIoc(ioc.iocValue)}
                    className="p-1.5 rounded bg-[#050B14] hover:bg-cyan-600 hover:text-white text-slate-400 transition-all"
                    title="Copy IOC"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

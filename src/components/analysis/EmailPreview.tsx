import React from 'react';
import { Mail, User, Tag, AlertCircle } from 'lucide-react';

interface EmailPreviewProps {
  senderEmail: string;
  senderName?: string;
  subject?: string;
  body: string;
  highlightKeywords?: string[];
}

export const EmailPreview: React.FC<EmailPreviewProps> = ({
  senderEmail,
  senderName,
  subject,
  body,
  highlightKeywords = ['suspended', 'suspension', 'verify', 'immediately', 'urgent', 'password', 'expires', 'unauthorized', 'click here', 'action required', 'login'],
}) => {
  // Function to highlight threat keywords & URLs
  const renderHighlightedBody = (text: string) => {
    if (!text) return null;

    // Tokenize text into words/URLs
    const urlRegex = /(https?:\/\/[^\s]+)/gi;
    const parts = text.split(urlRegex);

    return parts.map((part, pIdx) => {
      if (part.match(urlRegex)) {
        const isHttp = part.toLowerCase().startsWith('http://');
        return (
          <span
            key={pIdx}
            className={`inline-block font-mono text-xs px-2 py-0.5 rounded border mx-0.5 my-0.5 ${
              isHttp
                ? 'bg-red-950/80 text-red-300 border-red-500/60 shadow-[0_0_10px_rgba(239,68,68,0.3)]'
                : 'bg-cyan-950/80 text-cyan-300 border-cyan-500/60'
            }`}
          >
            {part} {isHttp && <span className="text-[10px] uppercase font-bold text-red-400 ml-1">(HTTP INSECURE)</span>}
          </span>
        );
      }

      // Check keywords
      let tokens: React.ReactNode[] = [part];
      highlightKeywords.forEach((kw) => {
        const newTokens: React.ReactNode[] = [];
        tokens.forEach((token) => {
          if (typeof token === 'string') {
            const regex = new RegExp(`(\\b${kw}\\b)`, 'gi');
            const subParts = token.split(regex);
            subParts.forEach((sp, sIdx) => {
              if (sp.toLowerCase() === kw.toLowerCase()) {
                newTokens.push(
                  <mark
                    key={`${kw}-${sIdx}`}
                    className="bg-amber-500/30 text-amber-200 border-b-2 border-amber-400 px-1 py-0.5 rounded font-semibold"
                  >
                    {sp}
                  </mark>
                );
              } else {
                newTokens.push(sp);
              }
            });
          } else {
            newTokens.push(token);
          }
        });
        tokens = newTokens;
      });

      return <React.Fragment key={pIdx}>{tokens}</React.Fragment>;
    });
  };

  return (
    <div className="glass-card overflow-hidden">
      {/* Email Header Bar */}
      <div className="p-4 bg-[#091526] border-b border-[#1E3A5F] space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>EMAIL ARTIFACT INSPECTOR</span>
          </div>
          <span className="text-[11px] font-mono text-cyan-400 bg-[#050B14] px-2 py-0.5 rounded border border-[#1E3A5F]">
            Raw Headers & Body
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1.5 text-xs">
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400 font-semibold w-16 shrink-0">From:</span>
            <span className="font-mono text-slate-100 font-medium break-all">
              {senderName ? `${senderName} <${senderEmail}>` : senderEmail}
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-slate-400 font-semibold w-16 shrink-0">Subject:</span>
            <span className="text-slate-200 font-medium">
              {subject || '(No Subject)'}
            </span>
          </div>
        </div>
      </div>

      {/* Email Body Preview */}
      <div className="p-5 bg-[#050B14]/90 text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap selection:bg-cyan-500/40 max-h-96 overflow-y-auto">
        {renderHighlightedBody(body)}
      </div>

      {/* Threat Highlight Legend */}
      <div className="px-4 py-2 bg-[#081220] border-t border-[#1E3A5F]/60 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
        <span className="font-semibold text-slate-300">Highlight Legend:</span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-amber-400 inline-block" /> Suspicious Phishing Keyword
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded bg-red-500 inline-block" /> Insecure / Threat URL
        </span>
      </div>
    </div>
  );
};

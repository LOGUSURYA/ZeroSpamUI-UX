import React from 'react';
import { Layout } from '../components/layout/Layout';
import { 
  ShieldCheck, 
  Layers, 
  Globe, 
  MailSearch, 
  Activity, 
  Zap, 
  BookOpen, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Radar,
  Brain
} from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const analyzers = [
    {
      name: 'Sender Analyzer',
      icon: MailSearch,
      description: 'Validates RFC 5322 compliance, detects free-mailbox enterprise spoofing (e.g. paypal.security@gmail.com), and uncovers display-name deception where the visible name contradicts the actual From: header.',
      examples: ['RFC Format Validation', 'Free-Mail Spoofing', 'Display-Name Mismatch'],
    },
    {
      name: 'Domain Analyzer',
      icon: Globe,
      description: 'Inspects the sender\'s domain for high-risk TLDs (.xyz, .top, .info), excessive hyphens, subdomain stacking (e.g. secure.login.paypal.evil.com), and Shannon entropy anomalies indicating algorithmically generated domains.',
      examples: ['High-Risk TLD Detection', 'Subdomain Stacking', 'Entropy Analysis'],
    },
    {
      name: 'Brand Similarity Analyzer',
      icon: Layers,
      description: 'Computes Levenshtein edit distance and normalized similarity percentage against a dictionary of major enterprise brands. Detects homoglyph and leet-speak substitutions (1↔l, 0↔o, rn↔m, vv↔w, cl↔d).',
      examples: ['paypa1 → PayPal (97%)', 'micros0ft → Microsoft (95%)', 'amaz0n → Amazon (92%)'],
    },
    {
      name: 'URL Analyzer',
      icon: Globe,
      description: 'Flags insecure HTTP links, raw IP address hostnames, credential-harvesting paths (/login, /verify, /secure, /auth), URL shortener redirectors, and excessive-length obfuscation tactics.',
      examples: ['HTTP Insecure Protocol', 'Raw IP Detection', 'Credential Harvesting Path'],
    },
    {
      name: 'Link Analyzer',
      icon: Zap,
      description: 'Detects anchor-text mismatch attacks where the displayed link text (e.g. "https://paypal.com") differs from the actual href target (e.g. "http://evil-phish.com/steal").',
      examples: ['Displayed vs Actual Mismatch', 'Hidden Redirect Links'],
    },
    {
      name: 'Keyword Analyzer',
      icon: BookOpen,
      description: 'Categorized threat keyword detection across 4 categories: URGENCY ("immediately", "expires"), CREDENTIAL_HARVESTING ("verify", "confirm", "login"), THREAT/FEAR ("suspended", "unauthorized"), and FINANCIAL_FRAUD ("invoice", "payment").',
      examples: ['Urgency Keywords', 'Credential Harvesting Terms', 'Financial Fraud Signals'],
    },
    {
      name: 'Urgency Analyzer',
      icon: Activity,
      description: 'Evaluates contextual psychological pressure patterns — deadline pressure ("within 24 hours"), consequence threats ("account will be terminated"), and authority impersonation ("security department requires").',
      examples: ['Deadline Pressure', 'Consequence Threats', 'Authority Impersonation'],
    },
    {
      name: 'Attachment Analyzer',
      icon: ShieldCheck,
      description: 'Detects dangerous file types (.exe, .scr, .bat, .ps1), double-extension obfuscation (.pdf.exe), and macro-enabled Office documents (.docm, .xlsm) that could deliver malware payloads.',
      examples: ['Double Extension Trick', 'Macro Documents', 'Executable Payloads'],
    },
  ];

  const socPlaybook = [
    { step: '1. Receive & Parse', description: 'Analyst submits suspicious email headers, body text, embedded URLs, and attachment metadata to the ZeroSpam analysis workspace.' },
    { step: '2. Heuristic Execution', description: '8 independent forensic analyzers run in parallel, each producing weighted indicator evidence with severity classifications.' },
    { step: '3. Score Normalization', description: 'The Risk Scoring Engine aggregates weighted contributions, normalizes to 0–100, and classifies the verdict: SAFE, SUSPICIOUS, HIGH_RISK, or PHISHING.' },
    { step: '4. IOC Extraction', description: 'Indicators of Compromise (domains, URLs, emails, IPs, hashes) are extracted and deduplicated for blocklist integration.' },
    { step: '5. Incident Report', description: 'A comprehensive PDF incident report is generated documenting evidence, timeline, IOCs, and recommended SOC quarantine actions.' },
    { step: '6. Triage & Response', description: 'Analyst assigns incident status (OPEN → INVESTIGATING → RESOLVED / FALSE_POSITIVE) and logs investigative notes.' },
  ];

  return (
    <Layout title="Methodology, Architecture & SOC Playbook" subtitle="How ZeroSpam's deterministic heuristic analysis engine detects phishing attacks without relying on ML black boxes.">
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Hero */}
        <div className="glass-card p-8 bg-gradient-to-br from-[#0C182B] via-[#0E2240] to-[#0C182B] border-cyan-500/30 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-cyber-glow mx-auto flex items-center justify-center">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight font-mono">
            ZERO<span className="text-cyan-400">SPAM</span>
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            ZeroSpam is a deterministic, explainable phishing investigation platform designed for Security Operations Centers. 
            Unlike ML-based classifiers that act as opaque black boxes, every indicator in ZeroSpam produces 
            human-readable forensic evidence explaining <strong className="text-cyan-300">exactly why</strong> a particular email or URL was flagged.
          </p>
        </div>

        {/* SOC Workflow */}
        <div className="space-y-4">
          <h2 className="text-base font-bold uppercase tracking-wider text-slate-100 font-mono flex items-center gap-2">
            <Brain className="w-5 h-5 text-cyan-400" />
            SOC Investigation Playbook
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {socPlaybook.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                className="glass-card p-4 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-cyan-600 flex items-center justify-center text-white text-xs font-bold shrink-0 font-mono">
                    {idx + 1}
                  </span>
                  <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide">{item.step}</h3>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Forensic Analyzers Deep Dive */}
        <div className="space-y-4">
          <h2 className="text-base font-bold uppercase tracking-wider text-slate-100 font-mono flex items-center gap-2">
            <Radar className="w-5 h-5 text-cyan-400" />
            8 Forensic Heuristic Analyzers
          </h2>

          <div className="space-y-4">
            {analyzers.map((analyzer, idx) => {
              const Icon = analyzer.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  className="glass-card p-5 flex flex-col sm:flex-row gap-4 hover:border-cyan-500/50"
                >
                  <div className="shrink-0 p-3 rounded-xl bg-cyan-950/80 border border-cyan-500/40 self-start text-cyan-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-sm font-bold text-slate-100">{analyzer.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{analyzer.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {analyzer.examples.map((ex, eIdx) => (
                        <span
                          key={eIdx}
                          className="px-2 py-0.5 rounded bg-[#050B14] border border-[#1E3A5F] text-[10px] font-mono text-cyan-300"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { label: 'Backend', tech: 'Spring Boot 3 / Java 17' },
              { label: 'Frontend', tech: 'React 18 / TypeScript / Vite' },
              { label: 'Database', tech: 'MySQL 8 / H2 Dev Fallback' },
              { label: 'Auth', tech: 'JWT + BCrypt + Spring Security' },
              { label: 'Styling', tech: 'Tailwind CSS + Framer Motion' },
              { label: 'Charts', tech: 'Recharts + Lucide Icons' },
              { label: 'PDF Export', tech: 'OpenPDF (LibrePDF)' },
              { label: 'Deployment', tech: 'Docker + Docker Compose' },
            ].map((t, idx) => (
              <div key={idx} className="p-3 bg-[#050B14] rounded-lg border border-[#1E3A5F]">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">{t.label}</span>
                <span className="font-semibold text-slate-200">{t.tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

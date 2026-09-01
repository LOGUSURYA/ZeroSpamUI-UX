import React from 'react';

export const LoadingSkeleton: React.FC<{ rows?: number }> = ({ rows = 4 }) => {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 bg-[#132744] rounded-lg w-1/3"></div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-[#0C182B] rounded-xl border border-[#1E3A5F]"></div>
        ))}
      </div>
      <div className="space-y-3">
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="h-16 bg-[#0C182B] rounded-xl border border-[#1E3A5F]"></div>
        ))}
      </div>
    </div>
  );
};

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}> = ({ title, description, actionText, onAction, icon }) => {
  return (
    <div className="glass-card p-12 text-center flex flex-col items-center justify-center max-w-md mx-auto my-8">
      {icon && <div className="p-3 rounded-full bg-[#050B14] border border-[#1E3A5F] mb-4 text-cyan-400">{icon}</div>}
      <h3 className="text-base font-bold text-slate-100 mb-1">{title}</h3>
      <p className="text-xs text-slate-400 leading-relaxed mb-6">{description}</p>
      {actionText && onAction && (
        <button onClick={onAction} className="cyber-button-primary text-xs px-4 py-2">
          {actionText}
        </button>
      )}
    </div>
  );
};

export const ErrorState: React.FC<{
  message?: string;
  onRetry?: () => void;
}> = ({ message = 'Failed to load telemetry data from backend.', onRetry }) => {
  return (
    <div className="glass-card p-8 text-center border-red-500/30 max-w-md mx-auto my-8">
      <div className="w-12 h-12 rounded-full bg-red-950/60 border border-red-500/50 flex items-center justify-center mx-auto mb-3 text-red-400">
        !
      </div>
      <h3 className="text-sm font-bold text-red-400 mb-1">SOC Service Communication Error</h3>
      <p className="text-xs text-slate-400 mb-4">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="cyber-button-secondary text-xs px-4 py-2">
          Retry Request
        </button>
      )}
    </div>
  );
};

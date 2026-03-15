import { Clock, User, Lock } from 'lucide-react';

interface InfoBox {
  label: string;
  value: string;
}

interface ProductIntroCardProps {
  title: string;
  subtitle: string;
  infoBoxes: [InfoBox, InfoBox, InfoBox];
  onStart: () => void;
}


export function ProductIntroCard({ title, subtitle, infoBoxes, onStart }: ProductIntroCardProps) {
  return (
    <div
      className="bg-white overflow-hidden mb-12"
      style={{
        borderRadius: '16px',
        boxShadow: '0 4px 24px 0 rgba(0,0,0,0.09)',
        border: '1px solid #f0f0f0',
      }}
    >
      <div className="grid md:grid-cols-2">
        <div
          className="p-8 md:p-10 flex flex-col justify-center"
          style={{ borderRight: '1px solid #f0f0f0' }}
        >
          <div
            className="flex items-center justify-center mb-6"
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: '#1A7F5A',
            }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="2" width="22" height="28" rx="3" stroke="white" strokeWidth="2" fill="none"/>
              <circle cx="16" cy="13" r="4" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M9 25c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
              <path d="M11 7h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M20.5 5.5l2 1.5-2 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h2 className="font-heading font-bold text-gray-900 mb-3 leading-tight" style={{ fontSize: '1.5rem' }}>
            {title}
          </h2>
          <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: '0.9375rem' }}>
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-2">
            <span
              className="inline-flex items-center gap-1.5 font-medium"
              style={{
                background: '#e8f5ef',
                color: '#1A7F5A',
                fontSize: '0.8125rem',
                padding: '6px 12px',
                borderRadius: '999px',
              }}
            >
              <Clock className="w-3.5 h-3.5" />
              Traitement 24h
            </span>
            <span
              className="inline-flex items-center gap-1.5 font-medium"
              style={{
                background: '#e8f5ef',
                color: '#1A7F5A',
                fontSize: '0.8125rem',
                padding: '6px 12px',
                borderRadius: '999px',
              }}
            >
              <User className="w-3.5 h-3.5" />
              Vérification humaine
            </span>
            <span
              className="inline-flex items-center gap-1.5 font-medium"
              style={{
                background: '#e8f5ef',
                color: '#1A7F5A',
                fontSize: '0.8125rem',
                padding: '6px 12px',
                borderRadius: '999px',
              }}
            >
              <Lock className="w-3.5 h-3.5" />
              Paiement sécurisé
            </span>
          </div>
        </div>

        <div className="p-8 md:p-10 flex flex-col gap-4">
          <div className="flex flex-col gap-3 flex-1">
            {infoBoxes.map((box, i) => (
              <div
                key={i}
                className="flex items-center justify-between"
                style={{
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  border: '1px solid #efefef',
                }}
              >
                <span className="text-gray-500 font-medium" style={{ fontSize: '0.875rem' }}>
                  {box.label}
                </span>
                <span className="font-semibold text-gray-900 text-right ml-4" style={{ fontSize: '0.875rem' }}>
                  {box.value}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={onStart}
            className="w-full flex items-center justify-center gap-2 text-white font-semibold transition-all duration-200"
            style={{
              background: '#F5A623',
              borderRadius: '12px',
              padding: '15px 24px',
              fontSize: '1rem',
              marginTop: '4px',
              boxShadow: '0 2px 8px rgba(245,166,35,0.35)',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#e09510')}
            onMouseLeave={e => (e.currentTarget.style.background = '#F5A623')}
          >
            Commencer ma demande
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

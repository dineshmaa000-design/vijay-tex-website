import { useState } from 'react';

export default function BrandLogo({ dark = false }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div className="flex items-center gap-3">
        <img
          src="/logo.png"
          alt="VIJAY TEX Logo"
          onError={() => setImgError(true)}
          className="h-10 w-auto object-contain rounded"
        />
        <div className="leading-tight">
          <span
            className={`block font-serif text-xl font-bold tracking-wide ${
              dark ? 'text-white' : 'text-navy'
            }`}
          >
            VIJAY <span className="text-primary">TEX</span>
          </span>
          <span
            className={`block text-[11px] italic tracking-wide ${
              dark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Your identity begins here...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-serif font-bold text-lg shadow-sm">
        VT
      </div>
      <div className="leading-tight">
        <span
          className={`block font-serif text-xl font-bold tracking-wide ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          VIJAY <span className="text-primary">TEX</span>
        </span>
        <span
          className={`block text-[11px] italic tracking-wide ${
            dark ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Your identity begins here...
        </span>
      </div>
    </div>
  );
}

export default function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      {/* Emblem */}
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 4 L36.5 32.5 L5.5 32.5 Z" stroke="#C9A96E" strokeWidth="1.1" fill="none" strokeLinejoin="round"/>
        <path d="M21 10 L32 30 L10 30 Z" stroke="rgba(201,169,110,0.28)" strokeWidth="0.6" fill="none" strokeLinejoin="round"/>
        <line x1="5.5" y1="32.5" x2="36.5" y2="32.5" stroke="#C9A96E" strokeWidth="1.1"/>
        <line x1="5.5" y1="35" x2="36.5" y2="35" stroke="rgba(201,169,110,0.3)" strokeWidth="0.5"/>
        <circle cx="21" cy="30" r="1.2" fill="#C9A96E"/>
        <path d="M1.5 8 L1.5 1.5 L8 1.5" stroke="#C9A96E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
        <path d="M34 1.5 L40.5 1.5 L40.5 8" stroke="#C9A96E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
        <path d="M1.5 34 L1.5 40.5 L8 40.5" stroke="#C9A96E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
        <path d="M34 40.5 L40.5 40.5 L40.5 34" stroke="#C9A96E" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
      </svg>

      {/* Wordmark */}
      <svg width="148" height="30" viewBox="0 0 148 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="21" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="21" fontWeight="400" letterSpacing="4" fill="#FDFAF6">VERONA</text>
        <text x="1" y="29" fontFamily="Jost, sans-serif" fontSize="7" fontWeight="300" letterSpacing="6.2" fill="#C9A96E" opacity="0.7">GRANITES</text>
        <line x1="0" y1="23.5" x2="80" y2="23.5" stroke="#C9A96E" strokeWidth="0.4" opacity="0.3"/>
      </svg>
    </div>
  );
}

// Colour acceptance marks for the cards taken through Ameriabank vPOS
// (Ameriabank Internet Acquiring Terms §4.10.11: colour logos are required).
// Drawn inline so they stay crisp; swap for the bank's official artwork if
// Ameriabank supplies a logo kit.

export function VisaLogo() {
  return (
    <svg viewBox="0 0 64 40" role="img" aria-label="Visa">
      <rect width="64" height="40" rx="6" fill="#fff" />
      <text
        x="32"
        y="27.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="19"
        fontWeight="900"
        fontStyle="italic"
        letterSpacing="-0.5"
        fill="#1a1f71"
      >
        VISA
      </text>
      <path d="M12 31.5h40" stroke="#f7b600" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function MastercardLogo() {
  return (
    <svg viewBox="0 0 64 40" role="img" aria-label="Mastercard">
      <rect width="64" height="40" rx="6" fill="#fff" />
      <circle cx="26" cy="20" r="11" fill="#eb001b" />
      <circle cx="38" cy="20" r="11" fill="#f79e1b" />
      <path d="M32 10.8a11 11 0 0 1 0 18.4 11 11 0 0 1 0-18.4z" fill="#ff5f00" />
    </svg>
  );
}

export function ArcaLogo() {
  return (
    <svg viewBox="0 0 64 40" role="img" aria-label="ArCa">
      <rect width="64" height="40" rx="6" fill="#fff" />
      <text
        x="32"
        y="26.5"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="17"
        fontWeight="800"
        fill="#003d7c"
      >
        Ar<tspan fill="#e30613">C</tspan>a
      </text>
    </svg>
  );
}

export default function PayLogos({ className = "" }: { className?: string }) {
  return (
    <div className={`pay-logos ${className}`}>
      <VisaLogo />
      <MastercardLogo />
      <ArcaLogo />
    </div>
  );
}

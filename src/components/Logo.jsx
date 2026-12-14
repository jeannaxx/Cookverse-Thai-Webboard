// กระทะ + ไอร้อน
export default function Logo({ size = 24, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="13" r="7" />
      <path d="M17 13h5" />
      <path d="M7 6c0-2 2-2 2-4M11 6c0-2 2-2 2-4" />
    </svg>
  );
}

// โลโก้ + ชื่อ ใช้ร่วมทุกหน้า
export function Brand({ sub }) {
  return (
    <span className="brand">
      <span className="brand-mark"><Logo size={18} /></span>
      <span className="brand-text">
        <span className="brand-name">Cookverse Thai</span>
        {sub && <span className="brand-sub">{sub}</span>}
      </span>
    </span>
  );
}

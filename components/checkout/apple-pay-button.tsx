"use client";

interface ApplePayButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  compact?: boolean;
  label?: string;
}

/** Apple-logo glyph so we don't depend on an external asset. */
function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 50 50"
      width="22"
      height="22"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M40.5,31.3c0,4-1.7,7.6-4.5,10.2c-2.4,2.3-5.7,3.6-9.1,3.6c-4.3,0-8.2-2.1-10.7-5.5c-3-4.1-3.6-9.6-1.6-14.1 c1.9-4.2,6.1-6.9,10.7-6.9c3.2,0,6.1,1.3,8.2,3.3C37.5,25.4,40.5,28.1,40.5,31.3z" />
      <path d="M31.2,12.5c0,1.9-0.8,3.7-2.1,5c-1.3,1.3-3.1,2-5,2c0-1.9,0.8-3.7,2.1-5s3.1-2,5-2C31.2,12.5,31.2,12.5,31.2,12.5z" />
    </svg>
  );
}

export function ApplePayButton({
  onClick,
  disabled,
  compact,
  label = "Buy with Apple Pay",
}: ApplePayButtonProps) {
  if (compact) {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        className="flex h-16 w-24 items-center justify-center rounded-xl bg-on-surface text-background transition-transform active:scale-[0.98] disabled:opacity-40 md:w-32"
      >
        <AppleGlyph />
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest px-6 py-5 text-on-surface transition-transform active:scale-95 disabled:opacity-40"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}
    >
      <AppleGlyph />
      <span className="text-title-md font-bold tracking-tight">{label}</span>
    </button>
  );
}

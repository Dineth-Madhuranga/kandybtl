/**
 * Kandy BTL logo lockup: the "B" logomark beside the KANDY / rule / BTL wordmark.
 * Mirrors the official vertical logo (Black BG version) in a horizontal layout
 * so it stays legible at navbar height on the dark theme.
 */
const SIZES = {
  md: { mark: 'h-10', kandy: 'text-[17px]', btl: 'text-[9px]', gap: 'gap-3' },
  lg: { mark: 'h-12 md:h-14', kandy: 'text-xl md:text-[22px]', btl: 'text-[10px] md:text-[11px]', gap: 'gap-3 md:gap-4' },
};

const BrandLogo = ({ size = 'md', className = '' }) => {
  const s = SIZES[size] ?? SIZES.md;

  return (
    <span
      className={`inline-flex items-center ${s.gap} ${className}`}
      role="img"
      aria-label="Kandy BTL - Outdoor Advertising Kandy"
    >
      <img src="/images/logo-mark.svg" alt="" aria-hidden="true" className={`${s.mark} w-auto`} />
      <span className="flex flex-col items-stretch leading-none text-chalk font-body" aria-hidden="true">
        {/* padding-left balances the trailing letter-spacing so text stays centred */}
        <span className={`${s.kandy} font-normal tracking-[0.4em] pl-[0.4em] text-center`}>KANDY</span>
        <span className="my-[5px] h-[2px] bg-[#193d99]" />
        <span className={`${s.btl} font-normal tracking-[0.8em] pl-[0.8em] text-center`}>BTL</span>
      </span>
    </span>
  );
};

export default BrandLogo;

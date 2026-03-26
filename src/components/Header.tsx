export default function Header() {
  return (
    <header className="text-center pt-12 pb-6 px-5 relative">
      <div className="inline-block bg-gradient-to-br from-accent to-accent-light text-white text-[11px] font-extrabold tracking-[3px] uppercase px-4 py-1.5 rounded-full mb-4">
        %100 Kurgu Değil
      </div>

      <h1 className="font-display text-[clamp(3rem,10vw,5.5rem)] font-bold text-text-primary leading-[0.9] tracking-tight">
        Whats
        <span className="text-wa-green block">ACM</span>
      </h1>

      <p className="text-text-secondary text-sm mt-3 font-semibold max-w-sm mx-auto">
        Altay Cem Meriç ile hiç yazışmadın mı? Şimdi üret.
      </p>
    </header>
  );
}

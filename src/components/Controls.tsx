import { TEMPLATES } from "../lib/constants";

interface Props {
  userName: string;
  setUserName: (v: string) => void;
  selectedTemplate: string;
  onSelectTemplate: (text: string) => void;
  onGenerate: () => void;
  loading: boolean;
}

export default function Controls({
  userName,
  setUserName,
  selectedTemplate,
  onSelectTemplate,
  onGenerate,
  loading,
}: Props) {
  return (
    <div className="rounded-[20px] border border-border-subtle bg-surface-elevated backdrop-blur-xl p-6">
      <h2 className="text-text-primary text-base font-extrabold mb-5 flex items-center gap-2">
        <span className="text-lg">✍️</span>
        Anını Üret
      </h2>

      {/* Name */}
      <label className="block text-text-secondary text-[11px] font-bold tracking-[1px] uppercase mb-2">
        Sen kimsin?
      </label>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="İsmin (ör: Mehmet, Ayşe...)"
        className="w-full bg-white/5 border border-border-subtle rounded-xl text-text-primary text-sm px-4 py-3 outline-none transition-colors focus:border-wa-green focus:bg-wa-green/5 placeholder:text-text-tertiary"
      />

      {/* Templates */}
      <label className="block text-text-secondary text-[11px] font-bold tracking-[1px] uppercase mb-2 mt-5">
        Senaryo Seç
      </label>
      <div className="grid grid-cols-1 gap-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.text}
            onClick={() => onSelectTemplate(t.text)}
            className={`text-left px-3.5 py-3 rounded-xl text-[12.5px] font-bold leading-snug transition-all cursor-pointer border ${
              selectedTemplate === t.text
                ? "border-wa-green/40 text-wa-green bg-wa-green/10"
                : "border-border-subtle text-text-secondary bg-white/[0.02] hover:border-wa-green/30 hover:text-wa-green hover:bg-wa-green/5"
            }`}
          >
            {t.emoji} {t.text}
          </button>
        ))}
      </div>

      {/* Generate button */}
      <button
        onClick={onGenerate}
        disabled={loading || !selectedTemplate}
        className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-br from-wa-dark-green to-wa-green text-white text-base font-black tracking-wide cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(37,211,102,0.35)] active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Üretiliyor...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            🚀 ACM ile Üret!
          </span>
        )}
      </button>
    </div>
  );
}

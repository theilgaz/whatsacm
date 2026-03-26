import { useEffect, useRef, useState, useCallback } from "react";
import { toPng } from "html-to-image";
import type { Message } from "../types";
import { getTime, sleep } from "../lib/utils";
import { LOADING_MESSAGES } from "../lib/constants";

interface Props {
  messages: Message[];
  loading: boolean;
  userName: string;
  onToast: (msg: string) => void;
}

interface RenderedMsg {
  sender: "acm" | "user";
  text: string;
  time: string;
}

export default function PhoneMockup({
  messages,
  loading,
  userName,
  onToast,
}: Props) {
  const chatRef = useRef<HTMLDivElement>(null);
  const screenshotRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState<RenderedMsg[]>([]);
  const [typingVisible, setTypingVisible] = useState(false);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);
  const [waStatus, setWaStatus] = useState("çevrimiçi");
  const renderingRef = useRef(false);

  // Loading text rotation
  useEffect(() => {
    if (!loading) return;
    setWaStatus("yazıyor...");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setLoadingText(LOADING_MESSAGES[i % LOADING_MESSAGES.length]);
    }, 1800);
    return () => {
      clearInterval(interval);
      setWaStatus("çevrimiçi");
    };
  }, [loading]);

  // Render messages one by one
  useEffect(() => {
    if (messages.length === 0) return;
    if (renderingRef.current) return;
    renderingRef.current = true;

    async function animate() {
      setRendered([]);
      const baseOffset = messages.length * 3;

      for (let i = 0; i < messages.length; i++) {
        const msg = messages[i];
        const isACM = msg.sender === "acm";

        if (isACM) {
          setTypingVisible(true);
          setWaStatus("yazıyor...");
          await sleep(600 + Math.random() * 400);
          setTypingVisible(false);
        }

        setRendered((prev) => [
          ...prev,
          {
            sender: msg.sender,
            text: msg.text,
            time: getTime(baseOffset - i * 2),
          },
        ]);

        await sleep(300 + Math.random() * 200);
      }

      setWaStatus("son görülme bugün");
      renderingRef.current = false;
    }

    animate();
  }, [messages]);

  // Auto-scroll
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [rendered, typingVisible]);

  // Generate screenshot as data URL
  const captureScreenshot = useCallback(async (): Promise<string | null> => {
    if (!screenshotRef.current) return null;

    // Temporarily expand chat to show all messages (no scroll clipping)
    const chatEl = chatRef.current;
    const prevMaxH = chatEl?.style.maxHeight;
    const prevOverflow = chatEl?.style.overflow;
    if (chatEl) {
      chatEl.style.maxHeight = "none";
      chatEl.style.overflow = "visible";
    }

    try {
      const dataUrl = await toPng(screenshotRef.current, {
        pixelRatio: 2,
        backgroundColor: "#0a0a0f",
      });
      return dataUrl;
    } catch {
      return null;
    } finally {
      if (chatEl) {
        chatEl.style.maxHeight = prevMaxH || "";
        chatEl.style.overflow = prevOverflow || "";
      }
    }
  }, []);

  const downloadScreenshot = useCallback(async () => {
    onToast("Screenshot hazırlanıyor...");
    const dataUrl = await captureScreenshot();
    if (!dataUrl) {
      onToast("Screenshot alınamadı");
      return;
    }
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "whatsacm.png";
    a.click();
    onToast("Screenshot indirildi!");
  }, [captureScreenshot, onToast]);

  const copyScreenshot = useCallback(async () => {
    onToast("Kopyalanıyor...");
    const dataUrl = await captureScreenshot();
    if (!dataUrl) {
      onToast("Screenshot alınamadı");
      return;
    }
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      onToast("Screenshot panoya kopyalandı!");
    } catch {
      // Fallback: copy text
      const text = rendered
        .map((m) => `${m.sender === "acm" ? "ACM" : userName}: ${m.text}`)
        .join("\n");
      await navigator.clipboard.writeText(text);
      onToast("Metin olarak kopyalandı");
    }
  }, [captureScreenshot, rendered, userName, onToast]);

  const shareScreenshot = useCallback(async () => {
    const dataUrl = await captureScreenshot();
    if (!dataUrl) {
      onToast("Screenshot alınamadı");
      return;
    }
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], "whatsacm.png", { type: "image/png" });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "WhatsACM",
          text: "ACM ile yazışmamı gör! whatsacm.ilg.az",
          files: [file],
        });
      } else {
        // Fallback to copy
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        onToast("Screenshot panoya kopyalandı, yapıştır ve paylaş!");
      }
    } catch {
      /* share cancelled */
    }
  }, [captureScreenshot, onToast]);

  const hasMessages = rendered.length > 0;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Screenshot capture area */}
      <div ref={screenshotRef} className="rounded-[36px]" style={{ backgroundColor: "#0a0a0f", padding: "16px" }}>
        {/* Phone frame */}
        <div className="w-full max-w-[360px] bg-[#111] rounded-[36px] p-2.5 shadow-[var(--shadow-phone)] relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-[#111] rounded-b-2xl z-10" />

          <div className="rounded-[28px] overflow-hidden bg-wa-chat-bg">
            {/* WhatsApp header */}
            <div className="bg-wa-teal px-3 py-2 flex items-center gap-2.5 relative z-20">
              <span className="text-white/90 text-xl cursor-pointer">‹</span>

              <div className="w-9 h-9 rounded-full bg-wa-dark-green flex items-center justify-center text-white text-sm font-bold shrink-0 border-2 border-white/15 overflow-hidden">
                <img
                  src="https://pbs.twimg.com/profile_images/1939958686287294465/jc8MNGhJ_400x400.jpg"
                  alt="ACM"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    (e.target as HTMLImageElement).parentElement!.textContent =
                      "AC";
                  }}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-white text-[15px] font-bold truncate">
                  Altay Cem Meriç
                </div>
                <div className="text-white/60 text-[11px]">{waStatus}</div>
              </div>

              <div className="flex gap-3.5 text-white/70 text-[17px]">
                <span>📞</span>
                <span>⋮</span>
              </div>
            </div>

            {/* Chat area */}
            <div
              ref={chatRef}
              className="min-h-[400px] max-h-[480px] overflow-y-auto px-2 py-3 flex flex-col gap-1"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M30 5 L55 20 L55 40 L30 55 L5 40 L5 20 Z' fill='none' stroke='%23000' stroke-opacity='0.025' stroke-width='1'/%3E%3C/svg%3E")`,
              }}
            >
              {!hasMessages && !loading && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3 py-10 text-black/30 text-center">
                  <span className="text-4xl">💬</span>
                  <p className="text-[13px] font-semibold leading-relaxed">
                    Bir senaryo gir ve
                    <br />
                    <strong className="text-black/50">
                      ACM ile anı üret!
                    </strong>
                  </p>
                </div>
              )}

              {hasMessages && (
                <>
                  {/* Date separator */}
                  <div className="text-center my-2">
                    <span className="bg-white/75 text-[#555] text-[11px] px-3 py-1 rounded-lg font-semibold shadow-sm">
                      Bugün
                    </span>
                  </div>

                  {rendered.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex mb-0.5 ${
                        msg.sender === "acm" ? "justify-start" : "justify-end"
                      }`}
                      style={{
                        animation: "msgSlideIn 0.25s var(--ease-spring) both",
                      }}
                    >
                      <div
                        className={`max-w-[80%] px-2.5 pt-1.5 pb-5 rounded-lg relative text-[13.5px] leading-snug break-words shadow-sm ${
                          msg.sender === "acm"
                            ? "bg-white rounded-tl-sm text-[#111]"
                            : "bg-wa-bubble-out rounded-tr-sm text-[#111]"
                        }`}
                      >
                        {msg.sender === "acm" && (
                          <div className="text-[12px] font-extrabold text-wa-dark-green mb-0.5">
                            Altay Cem Meriç
                          </div>
                        )}
                        <div>{msg.text}</div>
                        <span className="absolute bottom-1 right-2 text-[10px] text-black/35 font-semibold whitespace-nowrap flex items-center gap-0.5">
                          {msg.time}
                          {msg.sender === "user" && (
                            <span className="text-[#4FC3F7] text-[12px]">
                              ✓✓
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {/* Typing indicator */}
              {typingVisible && (
                <div className="flex mb-1">
                  <div className="bg-white rounded-lg rounded-tl-sm px-3.5 py-2.5 flex gap-1 items-center shadow-sm">
                    <span
                      className="w-[7px] h-[7px] bg-[#aaa] rounded-full"
                      style={{
                        animation: "typingBounce 1.2s ease-in-out infinite",
                      }}
                    />
                    <span
                      className="w-[7px] h-[7px] bg-[#aaa] rounded-full"
                      style={{
                        animation:
                          "typingBounce 1.2s ease-in-out infinite 0.2s",
                      }}
                    />
                    <span
                      className="w-[7px] h-[7px] bg-[#aaa] rounded-full"
                      style={{
                        animation:
                          "typingBounce 1.2s ease-in-out infinite 0.4s",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <div className="bg-[#f0f0f0] px-2 py-1.5 flex items-center gap-1.5">
              <div className="flex-1 bg-white rounded-full px-4 py-2 text-[13px] text-[#999] font-[var(--font-body)]">
                Mesaj yaz...
              </div>
              <div className="w-9 h-9 bg-wa-teal rounded-full flex items-center justify-center text-white text-base">
                🎤
              </div>
            </div>
          </div>

          {/* Loading overlay */}
          {loading && (
            <div className="absolute inset-0 rounded-[28px] bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-30">
              <div className="w-12 h-12 border-4 border-white/10 border-t-wa-green rounded-full animate-spin" />
              <span className="text-white text-[13px] font-bold">
                {loadingText}
              </span>
            </div>
          )}
        </div>

        {/* Watermark — visible in screenshot */}
        {hasMessages && (
          <div className="text-center mt-3">
            <span className="text-white/25 text-[11px] font-semibold">
              whatsacm.ilg.az
            </span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      {hasMessages && !loading && (
        <div className="flex gap-2.5 w-full max-w-[360px]">
          <button
            onClick={copyScreenshot}
            className="flex-1 py-2.5 rounded-xl border border-border-subtle bg-white/5 text-text-secondary text-[13px] font-bold cursor-pointer hover:bg-surface-hover hover:text-white transition-colors flex items-center justify-center gap-1.5"
          >
            📋 Kopyala
          </button>
          <button
            onClick={downloadScreenshot}
            className="flex-1 py-2.5 rounded-xl border border-border-subtle bg-white/5 text-text-secondary text-[13px] font-bold cursor-pointer hover:bg-surface-hover hover:text-white transition-colors flex items-center justify-center gap-1.5"
          >
            📸 İndir
          </button>
          <button
            onClick={shareScreenshot}
            className="flex-1 py-2.5 rounded-xl border border-border-subtle bg-white/5 text-text-secondary text-[13px] font-bold cursor-pointer hover:bg-surface-hover hover:text-white transition-colors flex items-center justify-center gap-1.5"
          >
            🔗 Paylaş
          </button>
        </div>
      )}
    </div>
  );
}

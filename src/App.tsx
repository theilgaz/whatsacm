import { useState, useCallback } from "react";
import Header from "./components/Header";
import Controls from "./components/Controls";
import PhoneMockup from "./components/PhoneMockup";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import { getPreset } from "./lib/presets";
import { sleep } from "./lib/utils";
import type { Message } from "./types";

export default function App() {
  const [userName, setUserName] = useState("Abdullah");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => setToast(msg), []);

  async function handleGenerate() {
    if (!selectedTemplate) {
      showToast("Bir senaryo seç!");
      return;
    }

    const preset = getPreset(selectedTemplate, userName || "Abdullah");
    if (!preset) {
      showToast("Senaryo bulunamadı!");
      return;
    }

    setLoading(true);
    setMessages([]);

    // Small fake delay for the loading feel
    await sleep(800 + Math.random() * 600);

    setMessages(preset);
    setLoading(false);
  }

  return (
    <div className="relative min-h-screen">
      <Header />

      <main className="max-w-[920px] mx-auto px-5 pb-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <Controls
          userName={userName}
          setUserName={setUserName}
          selectedTemplate={selectedTemplate}
          onSelectTemplate={setSelectedTemplate}
          onGenerate={handleGenerate}
          loading={loading}
        />

        <PhoneMockup
          messages={messages}
          loading={loading}
          userName={userName || "Abdullah"}
          onToast={showToast}
        />
      </main>

      <Footer />

      <Toast message={toast} onDone={() => setToast(null)} />
    </div>
  );
}

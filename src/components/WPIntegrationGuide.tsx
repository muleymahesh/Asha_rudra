import { useState } from "react";
import { Copy, Check, ExternalLink, HelpCircle, Sparkles, Code, Settings } from "lucide-react";

export default function WPIntegrationGuide() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"astra" | "elementor" | "custom-css">("astra");

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const astraColors = `/* WPAstra Customizer Global Palette Matching */
[theme-color]
Primary (Navy): #001f3f
Secondary (Accent Orange): #fc7127
Earthy Accent (Dark Orange): #a23f00
Background Alternative: #fbf9f8
White: #ffffff
Borders/Lines: #e4e2e2`;

  const customCSS = `/* Place this inside Astra Theme Customizer > Additional CSS */
@import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Work+Sans:wght@300;400;500;600;700&display=swap');

/* Dynamic Typography Matching */
.wp-astra-caslon-heading {
  font-family: 'Libre Caslon Text', Georgia, serif !important;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.wp-astra-work-sans-body {
  font-family: 'Work Sans', -apple-system, sans-serif !important;
}

/* Custom stats ribbon matching rules */
.offset-ribbon-wp {
  margin-top: -64px;
  position: relative;
  z-index: 100;
}

/* Hover Zoom effects for Elementor Container */
.elementor-agri-card {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  border: 1px solid #e4e2e2;
}
.elementor-agri-card:hover {
  border-color: #fc7127;
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0, 31, 63, 0.08);
}`;

  const elementorHTML = `<!-- 
  Copy-Paste this exact Tailwind CDN-Ready HTML block into your
  Elementor "HTML Code" Widget for instant pixel-perfect layouts!
-->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/3.4.1/tailwind.min.css">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700&family=Work+Sans:wght@300;400;500;600;700&display=swap');
  .font-caslon { font-family: 'Libre Caslon Text', Georgia, serif; }
  .font-work { font-family: 'Work Sans', sans-serif; }
</style>

<div class="bg-[#fbf9f8] text-[#1b1c1c] font-work p-8 border border-[#e4e2e2]">
  <div class="text-center mb-8">
    <span class="text-[#a23f00] font-semibold text-xs tracking-widest uppercase">Exporting Goodness</span>
    <h2 class="font-caslon text-3xl font-bold mt-2 text-[#001f3f]">Our WordPress Sync Setup</h2>
  </div>
  <!-- ... Paste into your Elementor Section ... -->
</div>`;

  return (
    <div className="bg-white rounded-xl shadow-2xl border border-border-gray overflow-hidden">
      <div className="bg-gradient-to-r from-primary-navy to-dark-navy p-6 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-accent-orange p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold">WP Integration & Setup Hub</h3>
            <p className="text-xs text-white/70 font-sans">For WPAstra theme & Elementor Page Builder</p>
          </div>
        </div>
        <span className="text-[10px] bg-white/10 text-white font-mono px-2 py-1 rounded">V1.2</span>
      </div>

      <div className="p-5">
        <p className="text-xs text-text-gray mb-4 font-sans leading-relaxed">
          We designed this page utilizing custom CSS standards completely compatible with the top-tier <strong>Astra Theme</strong> and <strong>Elementor Page Builder</strong> setting patterns. Follow the sync tabs below to replicate the exact layout in your WordPress environment.
        </p>

        {/* Tabs */}
        <div className="flex border-b border-border-gray mb-4">
          <button
            onClick={() => setActiveTab("astra")}
            className={`flex-1 pb-2 text-xs font-semibold uppercase tracking-wider text-center border-b-2 transition-all ${
              activeTab === "astra"
                ? "border-accent-orange text-accent-orange"
                : "border-transparent text-text-gray hover:text-primary-navy"
            }`}
          >
            Astra Theme Colors
          </button>
          <button
            onClick={() => setActiveTab("custom-css")}
            className={`flex-1 pb-2 text-xs font-semibold uppercase tracking-wider text-center border-b-2 transition-all ${
              activeTab === "custom-css"
                ? "border-accent-orange text-accent-orange"
                : "border-transparent text-text-gray hover:text-primary-navy"
            }`}
          >
            Astra Custom CSS
          </button>
          <button
            onClick={() => setActiveTab("elementor")}
            className={`flex-1 pb-2 text-xs font-semibold uppercase tracking-wider text-center border-b-2 transition-all ${
              activeTab === "elementor"
                ? "border-accent-orange text-accent-orange"
                : "border-transparent text-text-gray hover:text-primary-navy"
            }`}
          >
            Elementor HTML
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "astra" && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-bg-pale border border-border-gray rounded-lg p-4 font-sans text-xs">
              <h4 className="font-bold text-primary-navy mb-2 flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-accent-orange" /> WP Astra Color Sync Steps:
              </h4>
              <ol className="list-decimal list-inside space-y-2 text-text-gray leading-relaxed text-[11px]">
                <li>Go to your dashboard &gt; <strong>Appearance &gt; Customize</strong>.</li>
                <li>Navigate to <strong>Global &gt; Colors &gt; Base Colors</strong>.</li>
                <li>Map the palette hex values below into Astra's global presets for consistent header/footer color injection.</li>
              </ol>
            </div>

            <div className="relative">
              <pre className="bg-dark-navy text-neutral-300 rounded-lg p-3 text-[11px] font-mono overflow-x-auto max-h-[160px]">
                {astraColors}
              </pre>
              <button
                onClick={() => copyToClipboard(astraColors, "colors")}
                className="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white p-1.5 rounded transition-all"
                title="Copy colors"
              >
                {copiedText === "colors" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {activeTab === "custom-css" && (
          <div className="space-y-4">
            <div className="bg-bg-pale border border-border-gray rounded-lg p-4 font-sans text-xs">
              <h4 className="font-bold text-primary-navy mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-accent-orange" /> How to install Custom CSS:
              </h4>
              <p className="text-text-gray text-[11px] leading-relaxed mb-2">
                Paste the snippet into <strong>Customize &gt; Additional CSS</strong>. This forces correct serif elegant typography matching <em>Libre Caslon Text</em> and adds smooth tactile zoom effects onto your Elementor container sections.
              </p>
            </div>

            <div className="relative font-sans">
              <pre className="bg-dark-navy text-neutral-300 rounded-lg p-3 text-[11px] font-mono overflow-x-auto max-h-[160px]">
                {customCSS}
              </pre>
              <button
                onClick={() => copyToClipboard(customCSS, "css")}
                className="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white p-1.5 rounded transition-all"
                title="Copy CSS"
              >
                {copiedText === "css" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {activeTab === "elementor" && (
          <div className="space-y-4">
            <div className="bg-bg-pale border border-border-gray rounded-lg p-4 font-sans text-xs">
              <h4 className="font-bold text-primary-navy mb-2 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-accent-orange" /> Elementor HTML Integration:
              </h4>
              <p className="text-text-gray text-[11px] leading-relaxed">
                Add an <strong>HTML Code</strong> widget in Elementor, paste this code. It automatically references the exact Tailwind engine styles, bringing this page's visual harmony straight to your live WordPress page dynamically.
              </p>
            </div>

            <div className="relative">
              <pre className="bg-dark-navy text-neutral-300 rounded-lg p-3 text-[11px] font-mono overflow-x-auto max-h-[160px]">
                {elementorHTML}
              </pre>
              <button
                onClick={() => copyToClipboard(elementorHTML, "html")}
                className="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white p-1.5 rounded transition-all"
                title="Copy HTML Block"
              >
                {copiedText === "html" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-border-gray flex justify-between items-center text-xs">
          <span className="text-text-gray flex items-center gap-1">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
            Astra Theme Active
          </span>
          <a
            href="https://wpastra.com/docs/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-orange font-semibold hover:underline flex items-center gap-1"
          >
            Astra Docs <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

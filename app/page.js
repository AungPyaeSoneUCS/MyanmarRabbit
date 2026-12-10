"use client";

import { useEffect, useState } from "react";

const DEFAULT_TEXT =
  "မြန်မာစာ ဆိုသည်မှာ မြန်မာနိုင်ငံ၏ ရုံးသုံးဘာသာစကားဖြစ်သော မြန်မာဘာသာစကားကို ရေးသားရာတွင် အသုံးပြုသည့် အက္ခရာစာပေဖြစ်သည်။ ပျူစာရေးနည်းစနစ်ကို အခြေခံ၍ ပုဂံခေတ် (၁၂ ရာစုဝန်းကျင်) တွင် စတင်ထွန်းကားလာခဲ့ပြီး ပါဠိနှင့် သက္ကတဘာသာစကားတို့၏ လွှမ်းမိုးမှုများ ပါဝင်သည်။ အဝိုင်းပုံသဏ္ဌာန်ရှိသော ဗျည်းအက္ခရာ (၃၃) လုံးနှင့် သရများဖြင့် ဖွဲ့စည်းထားကာ 'ကတ္တား - ကံ - ကိရိယာ' ဝါကျတည်ဆောက်ပုံစနစ်ကို အသုံးပြုသည်။";

const ENCODINGS = [
  { value: "Unicode", label: "Unicode" },
  { value: "Zawgyi-One", label: "Zawgyi-One" },
  { value: "WinInnwa", label: "WinInnwa" },
  { value: "Wwin_Burmese1", label: "Wwin_Burmese1 (Yamin)" },
];

function getFontFamily(encoding) {
  if (encoding === "Unicode") return '"Pyidaungsu","Noto Sans Myanmar","Myanmar Text","Padauk","ThanLwin",sans-serif';
  if (encoding === "Zawgyi-One") return '"Zawgyi-One","Zawgyi1","Noto Sans Myanmar","sans-serif"';
  if (encoding === "WinInnwa") return '"WinInnwa","Win Innwa","Padauk","sans-serif"';
  if (encoding === "Wwin_Burmese1") return '"Wwin_Burmese1","Wwin_Burmese1","Padauk","sans-serif"';
  return "sans-serif";
}

function convertText(text, from, to) {
  if (from === to) return text;

  if (from === "Unicode" && to === "Zawgyi-One" && typeof window !== "undefined" && window.MyanmarConverter) {
    return window.MyanmarConverter.uni2zg(text);
  }
  if (from === "Zawgyi-One" && to === "Unicode" && typeof window !== "undefined" && window.MyanmarConverter) {
    return window.MyanmarConverter.zg2uni(text);
  }

  if (typeof window === "undefined" || !window.tlsMyanmarConverters) {
    throw new Error("Converter not loaded.");
  }

  const converters = window.tlsMyanmarConverters;

  if (from === "Unicode") {
    const converter = converters[to.toLowerCase()];
    if (!converter) throw new Error("Converter not found.");
    return converter.convertFromUnicode(text);
  }
  if (to === "Unicode") {
    const converterFrom = converters[from.toLowerCase()];
    if (!converterFrom) throw new Error("Converter not found.");
    return converterFrom.convertToUnicode(text);
  }

  const converterFrom = converters[from.toLowerCase()];
  const converterTo = converters[to.toLowerCase()];
  if (!converterFrom || !converterTo) throw new Error("Converter not found.");
  const unicodeText = converterFrom.convertToUnicode(text);
  return converterTo.convertFromUnicode(unicodeText);
}

export default function Home() {
  const [sourceEncoding, setSourceEncoding] = useState("Unicode");
  const [targetEncoding, setTargetEncoding] = useState("Zawgyi-One");
  const [sourceText, setSourceText] = useState(DEFAULT_TEXT);
  const [targetText, setTargetText] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => {
    try {
      setTargetText(convertText(sourceText, sourceEncoding, targetEncoding));
    } catch (e) {
      setTargetText("");
    }
  }, [sourceText, sourceEncoding, targetEncoding]);

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 1800);
    return () => clearTimeout(timer);
  }, [status]);

  const showStatus = (message) => setStatus(message);

  const copyText = async (value, label) => {
    if (!value) {
      showStatus("Nothing to copy.");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      showStatus(`${label} copied.`);
    } catch {
      try {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showStatus(`${label} copied.`);
      } catch {
        showStatus("Copy failed.");
      }
    }
  };

  const handleConvert = () => {
    try {
      setTargetText(convertText(sourceText, sourceEncoding, targetEncoding));
      showStatus("Converted.");
    } catch (e) {
      showStatus("Conversion error.");
    }
  };

  const handleSwap = () => {
    const nextSourceEnc = targetEncoding;
    const nextTargetEnc = sourceEncoding;
    const nextSourceText = targetText;
    const nextTargetText = sourceText;
    setSourceEncoding(nextSourceEnc);
    setTargetEncoding(nextTargetEnc);
    setSourceText(nextSourceText);
    setTargetText(nextTargetText);
    showStatus("Swapped.");
  };

  const handleClear = () => {
    setSourceText("");
    setTargetText("");
    showStatus("Cleared.");
  };

  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">&gt;_</span>
            <span className="brand-name">Myanmar Converter</span>
          </div>
          <nav className="site-nav" aria-label="Primary">
            <a className="nav-link" href="https://github.com/AungPyaeSoneUCS/MyanmarRabbit" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="converter container" aria-label="Converter">
          <div className="converter-grid">
            <div className="panel">
              <div className="panel-head">
                <label className="panel-label" htmlFor="sourceText">Source</label>
                <select
                  id="sourceEncoding"
                  className="encoding-select"
                  aria-label="Source encoding"
                  value={sourceEncoding}
                  onChange={(e) => setSourceEncoding(e.target.value)}
                >
                  {ENCODINGS.map((enc) => (
                    <option key={enc.value} value={enc.value}>{enc.label}</option>
                  ))}
                </select>
              </div>
              <textarea
                id="sourceText"
                className="text-input"
                spellCheck={false}
                placeholder="Type or paste source text here..."
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                style={{ fontFamily: getFontFamily(sourceEncoding) }}
              />
              <div className="panel-actions">
                <button type="button" className="btn btn-secondary" onClick={() => copyText(sourceText, "Source")}>
                  Copy source
                </button>
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <label className="panel-label" htmlFor="targetText">Target</label>
                <select
                  id="targetEncoding"
                  className="encoding-select"
                  aria-label="Target encoding"
                  value={targetEncoding}
                  onChange={(e) => setTargetEncoding(e.target.value)}
                >
                  {ENCODINGS.map((enc) => (
                    <option key={enc.value} value={enc.value}>{enc.label}</option>
                  ))}
                </select>
              </div>
              <textarea
                id="targetText"
                className="text-input"
                spellCheck={false}
                placeholder="Converted text will appear here..."
                value={targetText}
                onChange={(e) => setTargetText(e.target.value)}
                style={{ fontFamily: getFontFamily(targetEncoding) }}
              />
              <div className="panel-actions">
                <button type="button" className="btn btn-secondary" onClick={() => copyText(targetText, "Target")}>
                  Copy target
                </button>
              </div>
            </div>
          </div>

          <div className="toolbar">
            <button type="button" className="btn btn-primary" onClick={handleConvert}>Convert</button>
            <button type="button" className="btn btn-secondary" onClick={handleSwap}>Swap</button>
            <button type="button" className="btn btn-secondary" onClick={handleClear}>Clear</button>
            <p className="status" id="status" role="status" aria-live="polite">{status}</p>
          </div>
        </section>

        <section className="info container" aria-label="About">
          <div className="info-grid">
            <div className="info-block">
              <p className="eyebrow">About</p>
              <h2 className="section-title">Myanmar font conversion in your browser</h2>
            </div>
            <div className="info-block">
              <p className="body-text">Convert between Unicode, Zawgyi-One, WinInnwa, and Wwin_Burmese1 (Yamin). Conversion runs locally in your browser.</p>
              <p className="body-text muted">
                Source: <a className="inline-link" href="https://github.com/AungPyaeSoneUCS/MyanmarRabbit" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-text">Myanmar Converter</p>
          <p className="footer-text muted">
            Maintained by <a className="inline-link" href="https://github.com/AungPyaeSoneUCS" target="_blank" rel="noopener noreferrer">AungPyaeSoneUCS</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

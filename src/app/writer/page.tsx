"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Download, FileText, Sparkles, WandSparkles, ChevronDown, Check, ClipboardList, RotateCcw, LoaderCircle, RefreshCw, PencilLine, Expand } from "lucide-react";

const contentTypes = ["SEO blog article", "Shopify product description", "Landing page copy", "Social media caption", "Email copy"];
const tones = ["Professional", "Friendly", "Confident", "Conversational", "Persuasive", "Informative"];
const lengths = [
  { label: "Short · ~500 words", value: "approximately 500 words" },
  { label: "Standard · ~1,000 words", value: "approximately 1,000 words" },
  { label: "Detailed · ~1,500 words", value: "approximately 1,500 words" },
  { label: "Long · ~2,000 words", value: "approximately 2,000 words" },
];

type GenerationAction = "generate" | "regenerate" | "rewrite" | "expand";

export default function WriterPage() {
  const [title, setTitle] = useState("Untitled content");
  const [contentType, setContentType] = useState(contentTypes[0]);
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("");
  const [tone, setTone] = useState(tones[0]);
  const [keyword, setKeyword] = useState("");
  const [length, setLength] = useState(lengths[1].value);
  const [language, setLanguage] = useState("English");
  const [instructions, setInstructions] = useState("");
  const [includeFaqs, setIncludeFaqs] = useState(true);
  const [includeCta, setIncludeCta] = useState(true);
  const [draft, setDraft] = useState("");
  const [prompt, setPrompt] = useState("");
  const [copied, setCopied] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const [error, setError] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeAction, setActiveAction] = useState<GenerationAction | null>(null);
  const words = useMemo(() => draft.trim() ? draft.trim().split(/\s+/).length : 0, [draft]);

  function createPrompt(): string | null {
    if (!topic.trim()) {
      setError("Add a topic or product description before generating content.");
      return null;
    }
    const parts = [
      "You are an expert content strategist and writer.",
      `Create a ${contentType.toLowerCase()} about: ${topic.trim()}.`,
      audience.trim() ? `Target audience: ${audience.trim()}.` : "",
      goal.trim() ? `Primary goal: ${goal.trim()}.` : "",
      keyword.trim() ? `Primary target keyword: ${keyword.trim()}. Use it naturally; do not keyword-stuff.` : "",
      `Tone of voice: ${tone}.`,
      `Target length: ${length}.`,
      `Output language: ${language}.`,
      includeFaqs ? "Include a useful FAQ section with concise, specific answers where appropriate." : "",
      includeCta ? "Finish with a relevant, natural call to action." : "",
      instructions.trim() ? `Additional instructions: ${instructions.trim()}.` : "",
      "Write original, useful content. Avoid unsupported claims, filler, repetitive phrasing, and fabricated statistics. Use clear headings and formatting appropriate to the content type.",
    ].filter(Boolean);
    return parts.join("\n\n");
  }

  function buildPrompt() {
    const nextPrompt = createPrompt();
    if (!nextPrompt) return;
    setError("");
    setPrompt(nextPrompt);
  }

  async function generateContent(action: GenerationAction) {
    const nextPrompt = createPrompt();
    if (!nextPrompt) return;
    if ((action === "rewrite" || action === "expand") && !draft.trim()) {
      setError("Create a draft first, then you can improve or expand it.");
      return;
    }

    setPrompt(nextPrompt);
    setError("");
    setIsGenerating(true);
    setActiveAction(action);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: nextPrompt, action, draft }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Content generation failed. Please try again.");
      if (typeof data.content !== "string" || !data.content.trim()) {
        throw new Error("The AI returned an empty response. Please try again.");
      }
      setDraft(data.content.trim());
      if (title === "Untitled content") setTitle(topic.trim().slice(0, 70));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
      setActiveAction(null);
    }
  }

  async function copyText(value: string, kind: "draft" | "prompt") {
    if (!value.trim()) return;
    try {
      await navigator.clipboard.writeText(value);
      if (kind === "draft") {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } else {
        setPromptCopied(true);
        window.setTimeout(() => setPromptCopied(false), 1800);
      }
    } catch {
      setError("Clipboard access was blocked by your browser. Select and copy the text instead.");
    }
  }

  function exportDraft() {
    if (!draft.trim()) return;
    const blob = new Blob([draft], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = (title.trim() || "eizora-content").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase() + ".txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return <main className="writer-shell">
    <header className="writer-topbar">
      <Link href="/" className="writer-back"><ArrowLeft size={16}/> Dashboard</Link>
      <div className="writer-brand"><span className="writer-brand-mark"><Sparkles size={15}/></span><span>eizora <small>CONTENT STUDIO</small></span></div>
      <span className="writer-status"><i/> AI workspace</span>
    </header>
    <div className="writer-layout">
      <aside className="brief-panel">
        <div className="writer-eyebrow">CONTENT WORKSPACE</div>
        <h1>AI Writer</h1>
        <p className="writer-intro">Shape your brief and generation settings before drafting.</p>
        <label className="field-label">Content type</label>
        <div className="select-wrap"><select value={contentType} onChange={e=>setContentType(e.target.value)}>{contentTypes.map(t=><option key={t}>{t}</option>)}</select><ChevronDown size={15}/></div>
        <label className="field-label">What are we writing about? <span className="required-mark">REQUIRED</span></label>
        <textarea className="brief-input" rows={3} value={topic} onChange={e=>{setTopic(e.target.value);setError("");}} placeholder="Describe your topic, product or idea..."/>
        <label className="field-label">Target audience</label>
        <input className="brief-input single" value={audience} onChange={e=>setAudience(e.target.value)} placeholder="e.g. Small business owners"/>
        <label className="field-label">Primary goal</label>
        <input className="brief-input single" value={goal} onChange={e=>setGoal(e.target.value)} placeholder="e.g. Educate, rank, convert..."/>
        <label className="field-label">Tone of voice</label>
        <div className="select-wrap"><select value={tone} onChange={e=>setTone(e.target.value)}>{tones.map(t=><option key={t}>{t}</option>)}</select><ChevronDown size={15}/></div>
        <label className="field-label">Target keyword <span className="optional">OPTIONAL</span></label>
        <input className="brief-input single" value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="e.g. organic baby clothes"/>
        <div className="brief-divider"/>
        <div className="writer-eyebrow">GENERATION SETTINGS</div>
        <label className="field-label">Target length</label>
        <div className="select-wrap"><select value={length} onChange={e=>setLength(e.target.value)}>{lengths.map(item=><option value={item.value} key={item.value}>{item.label}</option>)}</select><ChevronDown size={15}/></div>
        <label className="field-label">Output language</label>
        <div className="select-wrap"><select value={language} onChange={e=>setLanguage(e.target.value)}>{["English","Urdu","Arabic","French","Spanish","German"].map(item=><option key={item}>{item}</option>)}</select><ChevronDown size={15}/></div>
        <label className="field-label">Additional instructions <span className="optional">OPTIONAL</span></label>
        <textarea className="brief-input" rows={3} value={instructions} onChange={e=>setInstructions(e.target.value)} placeholder="Mention structure, details to include, things to avoid..."/>
        <div className="writer-toggles">
          <label><input type="checkbox" checked={includeFaqs} onChange={e=>setIncludeFaqs(e.target.checked)}/> Include FAQs where relevant</label>
          <label><input type="checkbox" checked={includeCta} onChange={e=>setIncludeCta(e.target.checked)}/> Include a call to action</label>
        </div>
        <button className="build-prompt-button" onClick={buildPrompt} disabled={isGenerating}><ClipboardList size={15}/> Build AI prompt</button>
        <p className="prompt-helper">Preview the structured prompt before sending it to the AI writer.</p>
      </aside>
      <section className="editor-area">
        <div className="editor-heading"><div><div className="writer-eyebrow">YOUR DOCUMENT</div><h2>Writing workspace</h2></div><div className="editor-actions"><button className="ai-generate-button" onClick={()=>generateContent(draft.trim() ? "regenerate" : "generate")} disabled={isGenerating}>{isGenerating?<LoaderCircle className="spin-icon" size={15}/>:<Sparkles size={15}/>} {isGenerating?"Generating…":draft.trim()?"Regenerate":"Generate with AI"}</button><button onClick={()=>copyText(draft,"draft")} disabled={!draft.trim()||isGenerating}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":"Copy"}</button><button onClick={exportDraft} disabled={!draft.trim()||isGenerating}><Download size={15}/> Export .txt</button></div></div>
        {error&&<div className="writer-error" role="alert">{error}</div>}
        {draft.trim()&&<div className="draft-tools"><span>REFINE THIS DRAFT</span><button onClick={()=>generateContent("rewrite")} disabled={isGenerating}><PencilLine size={14}/> Improve writing</button><button onClick={()=>generateContent("expand")} disabled={isGenerating}><Expand size={14}/> Expand draft</button><button onClick={()=>generateContent("regenerate")} disabled={isGenerating}><RefreshCw size={14}/> New version</button></div>}
        <div className="document-card">
          <div className="document-toolbar"><span><FileText size={14}/> Draft document</span><span>{words} words</span></div>
          <input className="document-title" value={title} onChange={e=>setTitle(e.target.value)} aria-label="Document title"/>
          <div className="document-meta"><span>{contentType}</span><span>{tone} tone</span><span>{length}</span>{keyword&&<span>Keyword: {keyword}</span>}</div>
          <textarea className="document-editor" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Your AI-generated draft will appear here. You can edit it freely after generation."/>
          {!draft.trim()&&!isGenerating&&<div className="editor-empty"><div><WandSparkles size={22}/></div><strong>Your blank page is full of potential.</strong><p>Complete your brief and select Generate with AI to create your first draft.</p></div>}
          {isGenerating&&<div className="generation-overlay"><LoaderCircle className="spin-icon" size={24}/><strong>{activeAction==="rewrite"?"Improving your draft":activeAction==="expand"?"Expanding your draft":activeAction==="regenerate"?"Creating a fresh version":"Writing your content"}</strong><span>This can take a little while for longer articles.</span></div>}
          <div className="document-footer"><span>Edits are held in this workspace until you export them</span><span>{draft.length} characters</span></div>
        </div>
        {prompt&&<div className="prompt-preview">
          <div className="prompt-preview-head"><div><ClipboardList size={16}/><span><strong>Generation prompt</strong><small>Built from your content brief and settings</small></span></div><button onClick={()=>copyText(prompt,"prompt")}>{promptCopied?<Check size={14}/>:<Copy size={14}/>} {promptCopied?"Copied":"Copy prompt"}</button></div>
          <pre>{prompt}</pre>
          <button className="rebuild-button" onClick={buildPrompt}><RotateCcw size={13}/> Refresh prompt from current settings</button>
        </div>}
        <div className="writer-next"><div><Sparkles size={17}/><span><strong>Powered by Groq AI</strong><small>Your API key stays on the server. No paid fallback is configured.</small></span></div><span className="coming-soon">CONNECTED</span></div>
      </section>
    </div>
  </main>;
}

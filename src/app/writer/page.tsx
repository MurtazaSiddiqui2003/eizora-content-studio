"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Download, FileText, Sparkles, WandSparkles, ChevronDown, Check } from "lucide-react";

const contentTypes = ["SEO blog article", "Shopify product description", "Landing page copy", "Social media caption", "Email copy"];
const tones = ["Professional", "Friendly", "Confident", "Conversational", "Persuasive", "Informative"];

export default function WriterPage() {
  const [title, setTitle] = useState("Untitled content");
  const [contentType, setContentType] = useState(contentTypes[0]);
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("");
  const [tone, setTone] = useState(tones[0]);
  const [keyword, setKeyword] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const words = useMemo(() => draft.trim() ? draft.trim().split(/\\s+/).length : 0, [draft]);

  async function copyDraft() {
    if (!draft.trim()) return;
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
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
      <span className="writer-status"><i/> Workspace</span>
    </header>
    <div className="writer-layout">
      <aside className="brief-panel">
        <div className="writer-eyebrow">CONTENT WORKSPACE</div>
        <h1>AI Writer</h1>
        <p className="writer-intro">Shape your brief first. A clear direction leads to stronger content.</p>
        <label className="field-label">Content type</label>
        <div className="select-wrap"><select value={contentType} onChange={e=>setContentType(e.target.value)}>{contentTypes.map(t=><option key={t}>{t}</option>)}</select><ChevronDown size={15}/></div>
        <label className="field-label">What are we writing about?</label>
        <textarea className="brief-input" rows={3} value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Describe your topic, product or idea..."/>
        <label className="field-label">Target audience</label>
        <input className="brief-input single" value={audience} onChange={e=>setAudience(e.target.value)} placeholder="e.g. Small business owners"/>
        <label className="field-label">Primary goal</label>
        <input className="brief-input single" value={goal} onChange={e=>setGoal(e.target.value)} placeholder="e.g. Educate, rank, convert..."/>
        <label className="field-label">Tone of voice</label>
        <div className="select-wrap"><select value={tone} onChange={e=>setTone(e.target.value)}>{tones.map(t=><option key={t}>{t}</option>)}</select><ChevronDown size={15}/></div>
        <label className="field-label">Target keyword <span className="optional">OPTIONAL</span></label>
        <input className="brief-input single" value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="e.g. organic baby clothes"/>
        <div className="brief-note"><Sparkles size={15}/><span>AI generation is the next integration step. Your brief and editor are ready to use now.</span></div>
      </aside>
      <section className="editor-area">
        <div className="editor-heading"><div><div className="writer-eyebrow">YOUR DOCUMENT</div><h2>Writing workspace</h2></div><div className="editor-actions"><button onClick={copyDraft} disabled={!draft.trim()}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied":"Copy"}</button><button onClick={exportDraft} disabled={!draft.trim()}><Download size={15}/> Export .txt</button></div></div>
        <div className="document-card">
          <div className="document-toolbar"><span><FileText size={14}/> Draft document</span><span>{words} words</span></div>
          <input className="document-title" value={title} onChange={e=>setTitle(e.target.value)} aria-label="Document title"/>
          <div className="document-meta"><span>{contentType}</span><span>{tone} tone</span>{keyword&&<span>Keyword: {keyword}</span>}</div>
          <textarea className="document-editor" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Your draft starts here...&#10;&#10;You can write, paste or edit your content in this space. AI-assisted drafting and editing actions will be connected in the next step."/>
          {!draft.trim()&&<div className="editor-empty"><div><WandSparkles size={22}/></div><strong>Your blank page is full of potential.</strong><p>Start writing here, or prepare your brief for AI-assisted drafting.</p></div>}
          <div className="document-footer"><span>Autosave is not enabled yet</span><span>{draft.length} characters</span></div>
        </div>
        <div className="writer-next"><div><Sparkles size={17}/><span><strong>Next up: AI-powered drafting</strong><small>Generate, rewrite, expand and optimize from your brief.</small></span></div><span className="coming-soon">COMING NEXT</span></div>
      </section>
    </div>
  </main>;
}

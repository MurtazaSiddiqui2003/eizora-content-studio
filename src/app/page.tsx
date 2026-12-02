"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight, BookOpenText, CalendarDays, ChartNoAxesCombined, ChevronDown,
  CircleHelp, Command, FileText, FolderOpen, Globe2, LayoutDashboard, Lightbulb,
  Menu, MessageSquareText, Plus, Search, Settings2, Sparkles, WandSparkles,
} from "lucide-react";

type NavItem = { label: string; icon: typeof LayoutDashboard; tag?: string };
const primary: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "AI Writer", icon: WandSparkles, tag: "CORE" },
  { label: "SEO Studio", icon: ChartNoAxesCombined },
  { label: "GEO Studio", icon: Globe2, tag: "NEW" },
  { label: "Content Planner", icon: CalendarDays },
  { label: "Social Content", icon: MessageSquareText },
];
const library: NavItem[] = [{ label: "My Library", icon: FolderOpen }];
const actions = [
  { title: "Write an SEO article", detail: "Create a structured, search-focused blog post.", icon: BookOpenText, tone: "blue" },
  { title: "Optimize for AI search", detail: "Make useful content easier for AI systems to understand.", icon: Globe2, tone: "violet" },
  { title: "Create product copy", detail: "Write stronger titles and descriptions for your store.", icon: FileText, tone: "cyan" },
  { title: "Plan content", detail: "Turn ideas into a practical publishing plan.", icon: CalendarDays, tone: "amber" },
];

export default function Home() {
  const router = useRouter();
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showQuickStart, setShowQuickStart] = useState(false);

  const Sidebar = () => <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
    <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div><strong>eizora</strong><span>CONTENT STUDIO</span></div><button className="mobile-close" onClick={() => setMobileOpen(false)}>×</button></div>
    <button className="workspace-switch"><div className="workspace-avatar">E</div><div className="workspace-copy"><strong>Eizora Workspace</strong><span>Personal workspace</span></div><ChevronDown size={15}/></button>
    <div className="nav-label">WORKSPACE</div>
    <nav className="nav-list">{primary.map(item => <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => {if(item.label === "AI Writer"){router.push("/writer")}else{setActive(item.label)}setMobileOpen(false)}}><item.icon size={17}/><span>{item.label}</span>{item.tag && <small className={item.tag === "NEW" ? "tag-new" : ""}>{item.tag}</small>}</button>)}</nav>
    <div className="nav-label library-label">YOUR CONTENT</div>
    <nav className="nav-list">{library.map(item => <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => setActive(item.label)}><item.icon size={17}/><span>{item.label}</span></button>)}</nav>
    <div className="sidebar-bottom"><div className="tip-card"><div className="tip-icon"><Lightbulb size={16}/></div><strong>Better content starts with a clear goal.</strong><p>Know your audience, intent and next action before you write.</p></div><button className="nav-item"><Settings2 size={17}/><span>Settings</span></button><button className="nav-item"><CircleHelp size={17}/><span>Help & feedback</span></button><div className="profile-row"><div className="profile-avatar">M</div><div><strong>Your workspace</strong><span>Free plan</span></div><MoreDots/></div></div>
  </aside>;

  return <div className="app-shell"><Sidebar/><main className="main-area"><header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={19}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div><div className="top-actions"><div className="search-box"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your content"/><kbd>⌘ K</kbd></div><button className="icon-button"><CircleHelp size={17}/></button><div className="top-avatar">M</div></div></header>
      <div className="content-wrap"><div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR CONTENT WORKSPACE</div><h1>Make every word <span>work harder.</span></h1><p className="welcome-sub">Research, create and optimize content that moves your business forward.</p></div><button className="primary-button" onClick={() => setShowQuickStart(true)}><Plus size={17}/> Create content</button></div>
      <section className="hero-panel"><div className="hero-glow"/><div className="hero-content"><div className="hero-pill"><Sparkles size={13}/> YOUR CREATIVE WORKSPACE</div><h2>Good content gets attention.<br/><span>Great content gets results.</span></h2><p>From the first idea to the final optimization — bring your content workflow together in one place.</p><button className="hero-button" onClick={() => router.push("/writer")}>Start creating <ArrowUpRight size={16}/></button></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><Sparkles size={30}/></div><div className="float-card float-top"><span className="float-dot blue-dot"/> SEO-ready <strong>01</strong></div><div className="float-card float-bottom"><span className="float-dot purple-dot"/> AI discoverable <strong>02</strong></div><div className="orbit-node node-one"/><div className="orbit-node node-two"/></div></section>
      <div className="section-heading"><div><h3>What would you like to create?</h3><p>Choose a workflow and get from idea to first draft.</p></div><span className="section-count">04 WORKFLOWS</span></div>
      <section className="action-grid">{actions.map((action, i) => <button className="action-card" key={action.title} onClick={() => {if(i === 0 || i === 2){router.push("/writer")}else{setActive(i === 1 ? "GEO Studio" : "Content Planner");setShowQuickStart(true)}}}><div className={`action-icon ${action.tone}`}><action.icon size={19}/></div><div className="action-arrow"><ArrowUpRight size={16}/></div><h4>{action.title}</h4><p>{action.detail}</p><span className="card-link">Open workflow <span>→</span></span></button>)}</section>
      <section className="bottom-grid"><div className="recent-panel"><div className="panel-heading"><div><h3>Recent projects</h3><p>Your latest content, all in one place.</p></div><button className="text-button" onClick={() => setActive("My Library")}>View library <ArrowUpRight size={14}/></button></div><div className="empty-state"><div className="empty-icon"><FileText size={21}/></div><strong>Your next great piece starts here.</strong><p>Created content will appear here so you can pick up right where you left off.</p><button onClick={() => setShowQuickStart(true)}>Create your first project <ArrowUpRight size={14}/></button></div></div><div className="insight-panel"><div className="insight-top"><div className="insight-icon"><Lightbulb size={17}/></div><span>CONTENT NOTE</span></div><h3>Write for people first.</h3><p>Helpful, specific content builds trust with readers and gives search engines — traditional and AI-powered — clearer context.</p><div className="insight-footer"><span>THE EIZORA APPROACH</span><div className="insight-line"/></div></div></section>
      <footer className="footer"><span>© 2026 Eizora Labs</span><span>We build. We improve. We grow.</span><span className="footer-status"><i/> Workspace ready</span></footer></div></main>
    {showQuickStart && <div className="modal-backdrop" onClick={() => setShowQuickStart(false)}><div className="quick-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowQuickStart(false)}>×</button><div className="modal-icon"><WandSparkles size={21}/></div><div className="eyebrow">LET'S MAKE SOMETHING</div><h2>What are we creating?</h2><p>Choose a starting point. These workflows will become fully functional in the next build milestones.</p><div className="modal-options">{actions.map((a,i)=><button key={a.title} onClick={()=>{setShowQuickStart(false);if(i===0||i===2){router.push("/writer")}else{setActive(i===1?"GEO Studio":"Content Planner")}}}><a.icon size={18}/><span>{a.title}</span><ArrowUpRight size={15}/></button>)}</div><div className="modal-foot"><Command size={13}/> Your content stays in your workspace.</div></div></div>}
  </div>;
}
function MoreDots(){return <span className="more-dots">···</span>}

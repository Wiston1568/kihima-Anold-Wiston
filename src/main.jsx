import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API_BASE = 'https://kihima-backend.onrender.com/api/v1/auth';
const socials = [
  { name: 'GitHub', href: 'https://github.com/Wiston1568', icon: 'github' },
  { name: 'WhatsApp', href: 'https://wa.me/254707620397', icon: 'chat' },
  { name: 'Email', href: 'mailto:wistonanold2@gmail.com', icon: 'mail' },
];

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" /></>,
    cube: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    terminal: <><path d="m4 17 6-6-6-6M12 19h8" /></>,
    monitor: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" /></>,
  };
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.spark}</svg>;
}

function Header({ page, onAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: 'index.html', title: 'Home', id: 'home' },
    { href: 'Services.html', title: 'Services', id: 'services' },
    { href: 'contact.html', title: 'Contact', id: 'contact' },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[.07] bg-[#080b12]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="index.html" className="flex items-center gap-3" aria-label="Arnold Wiston home">
          <img className="h-10 w-10 rounded-xl object-cover ring-1 ring-white/15" src="Pictures/logo.jpg" alt="" />
          <span className="text-sm font-semibold tracking-wide text-white">ARNOLD <span className="text-emerald-300">WISTON</span></span>
        </a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map(({ href, title, id }) => <a key={id} href={href} className={`nav-link ${page === id ? 'nav-link-active' : ''}`}>{title}</a>)}
          <a href="contact.html" className="button-primary !px-5 !py-2.5">Let’s talk <Icon name="arrow" className="h-4 w-4" /></a>
        </div>
        <button className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </nav>
      {menuOpen && <div className="border-t border-white/10 bg-[#080b12] px-5 py-4 md:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          {links.map(({ href, title, id }) => <a key={id} href={href} className={`rounded-lg px-3 py-3 text-sm ${page === id ? 'text-emerald-300' : 'text-slate-300'}`}>{title}</a>)}
          <button onClick={() => { setMenuOpen(false); onAdmin(); }} className="mt-1 rounded-lg px-3 py-3 text-left text-sm text-slate-400">Admin sign in</button>
        </div>
      </div>}
    </header>
  );
}

function Footer({ onAdmin }) {
  return <footer className="border-t border-white/[.07] bg-[#080b12]">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-center sm:px-8 md:flex-row md:items-center md:justify-between md:text-left">
      <div className="flex items-center justify-center gap-3 md:justify-start">
        <img src="Pictures/logo.jpg" className="h-9 w-9 rounded-lg object-cover" alt="" />
        <div><p className="text-sm font-semibold text-white">Arnold Wiston</p><p className="text-xs text-slate-500">Building useful things for a connected world.</p></div>
      </div>
      <p className="text-xs text-slate-500">© {new Date().getFullYear()} Arnold Wiston. All rights reserved.</p>
      <div className="flex items-center justify-center gap-4">
        {socials.slice(0, 2).map(social => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className="text-slate-400 transition hover:text-emerald-300"><Icon name={social.icon} /></a>)}
        <button onClick={onAdmin} className="text-xs text-slate-500 transition hover:text-emerald-300">Admin</button>
      </div>
    </div>
  </footer>;
}

const expertise = [
  { icon: 'code', number: '01', title: 'Web engineering', text: 'Fast, thoughtful web applications built around real user needs—from interface through to reliable backend systems.', tags: ['React', 'Node.js', 'MongoDB'] },
  { icon: 'terminal', number: '02', title: 'Systems & automation', text: 'Practical tools and automation designed to simplify workflows and make technical systems work better.', tags: ['Rust', 'C', 'Automation'] },
  { icon: 'shield', number: '03', title: 'Security consulting', text: 'Responsible security reviews and guidance to help teams identify risks and strengthen their applications.', tags: ['Security reviews', 'Best practices'] },
  { icon: 'cube', number: '04', title: '3D & visualization', text: 'Clear, detailed 3D models and visualizations for technical concepts, prototypes, and digital environments.', tags: ['Blender', '3D modeling'] },
];

function ServiceCard({ item, index }) {
  return <article className="card group p-7 sm:p-8">
    <div className="mb-9 flex items-center justify-between">
      <div className="icon-tile"><Icon name={item.icon} className="h-6 w-6" /></div>
      <span className="font-mono text-xs tracking-[.2em] text-slate-600">0{index + 1}</span>
    </div>
    <h3 className="mb-3 text-xl font-semibold text-white">{item.title}</h3>
    <p className="min-h-[72px] text-sm leading-6 text-slate-400">{item.text}</p>
    <div className="mt-6 flex flex-wrap gap-2">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
  </article>;
}

function Home() {
  const [photo, setPhoto] = useState(0);
  const photos = ['Pictures/main.jpg', 'Pictures/image1.jpg', 'Pictures/image2.jpg', 'Pictures/image3.jpg'];
  useEffect(() => {
    const timer = window.setInterval(() => setPhoto(current => (current + 1) % photos.length), 5000);
    return () => window.clearInterval(timer);
  }, []);
  return <>
    <main>
      <section className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:pt-36">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-3.5 py-2 text-xs font-medium tracking-wide text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]" /> SYSTEMS ENGINEER & DEVELOPER
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
            Thoughtful tech.<br /><span className="text-gradient">Built to work.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            I’m Arnold Wiston—a developer and systems engineer creating useful digital experiences, dependable software, and secure infrastructure.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="Services.html" className="button-primary">Explore my work <Icon name="arrow" className="h-4 w-4" /></a>
            <a href="contact.html" className="button-secondary">Get in touch</a>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-500">
            <span className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-emerald-300" /> Web development</span>
            <span className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-emerald-300" /> Systems engineering</span>
            <span className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-emerald-300" /> Security-minded</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -inset-8 rounded-full bg-emerald-400/[.08] blur-3xl" />
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111821] p-3 shadow-2xl shadow-black/50">
            <img key={photos[photo]} src={photos[photo]} alt="A glimpse into Arnold's creative and technical workspace" className="h-full w-full rounded-[1.5rem] object-cover object-center transition duration-700" />
            <div className="absolute inset-x-3 bottom-3 rounded-b-[1.5rem] bg-gradient-to-t from-[#080b12]/95 via-[#080b12]/75 to-transparent px-6 pb-6 pt-16">
              <p className="text-xs font-medium uppercase tracking-[.2em] text-emerald-300">Curiosity in practice</p>
              <p className="mt-2 text-xl font-medium text-white">Design. Develop. Deliver.</p>
            </div>
            <div className="absolute right-7 top-7 flex items-center gap-2 rounded-full border border-white/10 bg-[#080b12]/75 px-3 py-2 text-[11px] text-slate-200 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Open to opportunities
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#111821] px-4 py-3 shadow-xl sm:flex">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-300/10 text-emerald-300"><Icon name="spark" /></div>
            <div><p className="text-sm font-semibold text-white">Built with purpose</p><p className="text-xs text-slate-500">From concept to launch</p></div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[.06] bg-white/[.015]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="eyebrow">WHAT I DO</p><h2 className="section-title mt-3">A broad toolkit. <span className="text-slate-500">One goal.</span></h2></div>
            <a href="Services.html" className="inline-flex items-center gap-2 text-sm text-emerald-300 transition hover:gap-3">View all services <Icon name="arrow" className="h-4 w-4" /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{expertise.map((item, index) => <ServiceCard item={item} index={index} key={item.title} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 rounded-[2rem] border border-emerald-300/10 bg-gradient-to-br from-emerald-300/[.08] via-[#111821] to-[#111821] p-7 sm:p-12 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">Let’s make something that makes a difference.</h2><p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">Have a question, an idea, or a challenge to work through? I’d love to hear about it.</p></div>
          <a href="contact.html" className="button-primary w-fit">Start a conversation <Icon name="arrow" className="h-4 w-4" /></a>
        </div>
      </section>
    </main>
  </>;
}

function Services() {
  const [filter, setFilter] = useState('All expertise');
  const categories = ['All expertise', 'Development', 'Security', 'Creative'];
  const categoryMap = { 'Web engineering': 'Development', 'Systems & automation': 'Development', 'Security consulting': 'Security', '3D & visualization': 'Creative' };
  const visible = expertise.filter(item => filter === 'All expertise' || categoryMap[item.title] === filter);
  return <main className="mx-auto min-h-[calc(100vh-160px)] max-w-7xl px-5 pb-24 pt-36 sm:px-8">
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow">CAPABILITIES</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-.04em] text-white sm:text-6xl">Technology, thoughtfully applied.</h1>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">A practical mix of engineering, security, and creative problem-solving to help bring your ideas to life.</p>
    </div>
    <div className="mt-11 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter services">
      {categories.map(category => <button key={category} onClick={() => setFilter(category)} aria-pressed={filter === category} className={`rounded-full border px-4 py-2.5 text-sm transition ${filter === category ? 'border-emerald-300/40 bg-emerald-300/10 text-emerald-200' : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'}`}>{category}</button>)}
    </div>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{visible.map((item, index) => <ServiceCard item={item} index={index} key={item.title} />)}</div>
    <div className="mt-16 rounded-3xl border border-white/[.08] bg-white/[.025] p-7 text-center sm:p-10">
      <p className="text-xs font-medium uppercase tracking-[.2em] text-emerald-300">LET’S WORK TOGETHER</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">Have a challenge in mind?</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-400">Tell me what you’re working on and we’ll figure out a thoughtful way forward.</p>
      <a href="contact.html" className="button-primary mt-6">Discuss your project <Icon name="arrow" className="h-4 w-4" /></a>
    </div>
  </main>;
}

function Contact() {
  return <main className="mx-auto grid min-h-[calc(100vh-160px)] max-w-7xl items-start gap-12 px-5 pb-24 pt-36 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
    <div>
      <p className="eyebrow">GET IN TOUCH</p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-[-.04em] text-white sm:text-5xl">Let’s start a conversation.</h1>
      <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">Have a project to discuss, a question, or just want to say hello? Send a note and I’ll get back to you.</p>
      <div className="mt-9 space-y-3">
        {socials.map(({ name, href, icon }) => <a key={name} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="group flex items-center gap-4 rounded-2xl border border-white/[.08] bg-white/[.025] p-4 transition hover:border-emerald-300/25 hover:bg-emerald-300/[.04]">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-300/[.08] text-emerald-300"><Icon name={icon} /></div>
          <div className="flex-1"><p className="text-xs text-slate-500">{name === 'Email' ? 'EMAIL ME' : `FIND ME ON ${name.toUpperCase()}`}</p><p className="mt-1 text-sm font-medium text-slate-200">{name === 'Email' ? 'wistonanold2@gmail.com' : name === 'GitHub' ? 'github.com/Wiston1568' : 'Chat on WhatsApp'}</p></div>
          <Icon name="arrow" className="h-4 w-4 text-slate-600 transition group-hover:text-emerald-300" />
        </a>)}
      </div>
    </div>
    <form action="https://formspree.io/f/mzeeappo" method="POST" className="rounded-3xl border border-white/[.08] bg-[#111821] p-6 shadow-2xl shadow-black/20 sm:p-9">
      <p className="text-xs font-medium uppercase tracking-[.2em] text-emerald-300">SEND A MESSAGE</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">Tell me about it.</h2>
      <div className="mt-7 space-y-5">
        <label className="field-label">Your name<input className="field-input" type="text" name="name" placeholder="How should I address you?" autoComplete="name" required /></label>
        <label className="field-label">Email address<input className="field-input" type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></label>
        <label className="field-label">Your message<textarea className="field-input min-h-36 resize-y" name="message" rows="5" placeholder="A little about what you have in mind..." required /></label>
      </div>
      <button type="submit" className="button-primary mt-6 w-full">Send message <Icon name="arrow" className="h-4 w-4" /></button>
      <p className="mt-4 text-center text-xs text-slate-500">Your information is only used to respond to your message.</p>
    </form>
  </main>;
}

function AdminModal({ open, onClose }) {
  const [step, setStep] = useState('login');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => { if (!open) { setStep('login'); setMessage(''); setPin(''); setCode(''); } }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);
  if (!open) return null;

  async function submit(event) {
    event.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      const endpoint = step === 'login' ? '/pin-login' : step === 'email' ? '/request-otp' : '/verify-otp';
      const body = step === 'login' ? { pin } : step === 'email' ? { email } : { email, otp: code };
      if (step === 'login' && !/^\d{4}$/.test(pin)) throw new Error('Enter your four-digit PIN.');
      if (step === 'code' && !/^\d{6}$/.test(code)) throw new Error('Enter the six-digit code from your email.');
      const response = await fetch(`${API_BASE}${endpoint}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'The request could not be completed.');
      if (step === 'email') {
        sessionStorage.setItem('recovery_email', email);
        setStep('code');
        setMessage('Code sent. Check your inbox to continue.');
      } else if (step === 'login' || step === 'code') {
        if (data.token) localStorage.setItem('sys_token', data.token);
        window.location.href = 'console/index.html';
      }
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#03060b]/85 p-4 backdrop-blur-md" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="admin-title" className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111821] p-6 shadow-2xl sm:p-8">
      <div className="flex items-start justify-between"><div><p className="eyebrow">RESTRICTED ACCESS</p><h2 id="admin-title" className="mt-2 text-2xl font-semibold text-white">{step === 'login' ? 'Admin sign in' : step === 'email' ? 'Recover access' : 'Verify your code'}</h2></div><button onClick={onClose} aria-label="Close dialog" className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"><Icon name="close" /></button></div>
      <p className="mt-3 text-sm leading-6 text-slate-400">{step === 'login' ? 'Enter your four-digit PIN to continue to the admin console.' : step === 'email' ? 'Enter the email address linked to your account.' : 'Enter the six-digit recovery code sent to your email.'}</p>
      <form onSubmit={submit} className="mt-6">
        <input type="text" name="username" autoComplete="username" value="admin" readOnly tabIndex="-1" aria-hidden="true" className="hidden" />
        {step === 'login' && <input autoFocus className="field-input text-center font-mono text-2xl tracking-[.5em]" aria-label="Admin PIN" type="password" inputMode="numeric" autoComplete="current-password" maxLength="4" value={pin} onChange={event => setPin(event.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="••••" required />}
        {step === 'email' && <input autoFocus className="field-input" aria-label="Recovery email" type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" required />}
        {step === 'code' && <input autoFocus className="field-input text-center font-mono text-2xl tracking-[.4em]" aria-label="Recovery code" type="text" inputMode="numeric" maxLength="6" value={code} onChange={event => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="000000" required />}
        {message && <p role="status" className="mt-3 text-sm text-emerald-200">{message}</p>}
        <button disabled={loading} className="button-primary mt-5 w-full disabled:cursor-wait disabled:opacity-60">{loading ? 'Please wait…' : step === 'login' ? 'Sign in' : step === 'email' ? 'Send recovery code' : 'Verify code'}</button>
      </form>
      <div className="mt-5 flex justify-between text-sm">
        {step === 'login' ? <button className="text-slate-400 hover:text-white" onClick={() => { setStep('email'); setMessage(''); }}>Forgot PIN?</button> : <button className="text-slate-400 hover:text-white" onClick={() => { setStep('login'); setMessage(''); }}>Back to sign in</button>}
        {step === 'code' && <button className="text-emerald-300 hover:text-emerald-200" onClick={() => { setStep('email'); setMessage(''); }}>Change email</button>}
      </div>
    </section>
  </div>;
}

const consolePanels = {
  CORE_SYSTEM: { heading: 'Core systems', description: 'Application status and configuration', items: [{ title: 'Main Client', status: 'Online', detail: 'APP-001 · v2.3.1' }, { title: 'Beta Dashboard', status: 'Offline', detail: 'APP-002 · v1.9.8' }] },
  GARDEN_MONITOR: { heading: 'Account monitor', description: 'Demo account records', items: [{ title: '+254 700 111 222', status: 'Active', detail: 'HWID-1001' }, { title: '+254 700 333 444', status: 'Restricted', detail: 'HWID-1002' }] },
  FINANCIAL_GRID: { heading: 'Overview', description: 'Sample metrics for this interface preview', items: [{ title: 'Today’s revenue', status: 'KES 15,420', detail: 'Sample data' }, { title: 'Active accounts', status: '91', detail: 'Sample data' }, { title: 'Monthly projection', status: 'KES 462,600', detail: 'Sample data' }] },
  LIVE_TERMINAL: { heading: 'Activity', description: 'Recent system events', items: [{ title: 'Codespace initialized', status: 'Ready', detail: 'System startup' }, { title: 'API layer connected', status: 'Ready', detail: 'Service status' }, { title: 'All systems nominal', status: 'Ready', detail: 'Health check' }] },
  SECURITY_VAULT: { heading: 'Security settings', description: 'Security controls are available to authorized administrators.', items: [{ title: 'Account access', status: 'Protected', detail: 'Authentication required' }, { title: 'Payment controls', status: 'Protected', detail: 'Authentication required' }] },
};

function Console() {
  const [active, setActive] = useState('CORE_SYSTEM');
  const panel = consolePanels[active];
  const adminToken = localStorage.getItem('sys_token');
  return <main className="min-h-screen bg-[#080b12] px-5 py-7 text-white sm:px-8 sm:py-10">
    <div className="mx-auto max-w-7xl">
      <header className="flex flex-wrap items-center justify-between gap-5">
        <a href="../index.html" className="flex items-center gap-3"><img src="../Pictures/logo.jpg" alt="" className="h-11 w-11 rounded-xl object-cover" /><div><p className="font-semibold">Wiston Console</p><p className="text-xs text-slate-500">SYSTEM OVERVIEW</p></div></a>
        <div className="flex items-center gap-3"><span className="hidden items-center gap-2 text-xs text-slate-400 sm:flex"><span className={`h-2 w-2 rounded-full ${adminToken ? 'bg-emerald-400' : 'bg-amber-400'}`} />{adminToken ? 'Authenticated session' : 'Preview mode'}</span><a href="../index.html" className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:border-white/20 hover:text-white">Return to site</a></div>
      </header>
      {!adminToken && <div className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/[.06] px-5 py-4 text-sm text-amber-100/80">You’re viewing a limited preview. Sign in from the main site to access your admin account.</div>}
      <div className="mt-8 grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="rounded-2xl border border-white/[.08] bg-white/[.025] p-3">
          <p className="px-3 py-3 text-[10px] font-medium tracking-[.2em] text-slate-500">WORKSPACE</p>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {Object.keys(consolePanels).map((key, index) => <button onClick={() => setActive(key)} key={key} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${active === key ? 'bg-emerald-300/10 text-emerald-200' : 'text-slate-400 hover:bg-white/[.04] hover:text-white'}`}><span className="font-mono text-xs opacity-50">0{index + 1}</span><span>{consolePanels[key].heading}</span></button>)}
          </div>
        </aside>
        <section className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[.08] pb-6"><div><p className="text-xs uppercase tracking-[.2em] text-emerald-300">CONTROL CENTER</p><h1 className="mt-2 text-2xl font-semibold">{panel.heading}</h1><p className="mt-1 text-sm text-slate-500">{panel.description}</p></div><span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-slate-500">{active.replaceAll('_', ' ')}</span></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {panel.items.map(item => <article key={item.title} className="rounded-xl border border-white/[.08] bg-[#080b12]/65 p-5"><div className="flex items-start justify-between gap-3"><h2 className="font-medium">{item.title}</h2><span className={`text-xs ${item.status === 'Online' || item.status === 'Ready' || item.status === 'Active' ? 'text-emerald-300' : item.status === 'Offline' || item.status === 'Restricted' ? 'text-amber-300' : 'text-slate-400'}`}>{item.status}</span></div><p className="mt-4 text-xs text-slate-500">{item.detail}</p></article>)}
          </div>
          {active === 'SECURITY_VAULT' && <p className="mt-6 rounded-xl border border-white/[.08] bg-black/20 p-4 text-xs leading-5 text-slate-500">This preview does not apply changes to accounts, payments, or security settings.</p>}
        </section>
      </div>
    </div>
  </main>;
}

function App() {
  const path = window.location.pathname.toLowerCase();
  const isConsole = path.includes('/console/');
  const page = path.endsWith('services.html') ? 'services' : path.endsWith('contact.html') ? 'contact' : 'home';
  const [adminOpen, setAdminOpen] = useState(false);
  useEffect(() => {
    const onShortcut = event => {
      if (event.ctrlKey && event.shiftKey && ['l', 'k'].includes(event.key.toLowerCase())) {
        event.preventDefault();
        setAdminOpen(true);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);
  if (isConsole) return <Console />;
  return <div className="min-h-screen bg-[#080b12] text-slate-100">
    <div className="site-glow" aria-hidden="true" />
    <Header page={page} onAdmin={() => setAdminOpen(true)} />
    {page === 'services' ? <Services /> : page === 'contact' ? <Contact /> : <Home />}
    <Footer onAdmin={() => setAdminOpen(true)} />
    <AdminModal open={adminOpen} onClose={() => setAdminOpen(false)} />
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);

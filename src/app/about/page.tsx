"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ABOUT_CSS = `.about-page{--navy:#092b4d;--navy-dark:#061e37;--ink:#102d4e;--blue:#1e6b9f;--orange:#f17619;--pale:#eef5fb;--mint:#eef8f6;--text:#36495d;--border:#dce5ed;--max:1200px;margin:0;background:#fff;color:var(--ink);font:15px/1.5 Inter,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh}
.about-page *{box-sizing:border-box}.about-page a{color:inherit;text-decoration:none}.about-page img{max-width:100%;display:block}.about-page button{font:inherit}.about-page .container{width:min(var(--max),calc(100% - 52px));margin:auto}
.about-page .site-header{position:sticky;top:0;z-index:30;background:var(--navy-dark);color:#fff;box-shadow:0 4px 18px #061e3720}.about-page .nav{min-height:72px;display:flex;align-items:center;gap:24px;justify-content:flex-start}.about-page .brand{display:flex;gap:11px;align-items:center;flex-shrink:0;margin-right:0}.about-page .brand img{width:90px;height:auto;object-fit:contain}.about-page .brand strong{font-size:24px;line-height:1.05;display:block;letter-spacing:-.8px}.about-page .brand small{font-size:10px;display:block}.about-page .nav-links{display:flex;align-items:center;gap:20px;font-size:13px;font-weight:650;margin-left:auto}.about-page .nav-links>a:not(.button):hover{color:#ffc8a6}.about-page .nav-links a[aria-current="page"]{border-bottom:3px solid var(--orange);padding-bottom:5px}.about-page .menu-btn{display:none;background:transparent;color:#fff;border:0;font-size:27px;cursor:pointer}.about-page .button{border-radius:12px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:750;padding:12px 18px;border:1px solid transparent;transition:transform .2s,background .2s;cursor:pointer}.about-page .button:hover{transform:translateY(-2px)}.about-page .button.orange{color:white;background:var(--orange)}.about-page .button.white{background:#fff;color:var(--navy)}.about-page .button.outline{border-color:#9db6cb;color:#fff;background:#ffffff0b}
.about-page .nav-dd{position:relative}.about-page .nav-dd-trigger{background:transparent;border:0;color:white;font:inherit;font-weight:650;padding:0;display:flex;align-items:center;gap:4px;cursor:pointer}.about-page .nav-dd-trigger:hover{color:#ffbb8d}.about-page .nav-dd-menu{display:none;position:absolute;top:calc(100% + 16px);left:0;width:320px;max-height:70vh;overflow:auto;background:#fff;color:#1e3a52;border:1px solid #e5e7eb;border-radius:16px;box-shadow:0 18px 40px #00000018;padding:10px;z-index:40}.about-page .nav-dd-menu.open{display:block}.about-page .dd-group-title{padding:8px 10px;font-size:13px;font-weight:800;color:#142c40}.about-page .dd-link{display:block;padding:8px 10px;border-radius:10px;font-size:13px;font-weight:500;color:#4b5f71}.about-page .dd-link:hover{background:#f4f8fb;color:#17577a}.about-page .dd-sub{padding:2px 0 6px 6px}
.about-page .hero{background:#f4f7fb;overflow:hidden;position:relative}.about-page .hero-layout{display:grid;grid-template-columns:1fr 1fr;min-height:420px;align-items:stretch}.about-page .hero-copy{padding:53px 24px 45px max(26px,calc((100vw - min(var(--max),100vw - 52px)) / 2));display:flex;flex-direction:column;justify-content:center;position:relative;z-index:2}.about-page .eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:1.1px;color:#0e5683;font-weight:850}.about-page .eyebrow:after,.about-page .orange-rule{content:"";display:block;width:50px;height:4px;border-radius:10px;background:var(--orange);margin-top:7px}.about-page .hero h1{font-size:clamp(34px,3.8vw,53px);line-height:1.07;letter-spacing:-1.5px;margin:20px 0 16px;max-width:430px}.about-page .hero h1 em{font-style:normal;color:#e76b13}.about-page .hero p{font-size:16px;line-height:1.53;max-width:390px;margin:0 0 22px;color:#34495d}.about-page .hero-photo{min-height:420px;background:linear-gradient(90deg,#f4f7fb 0%,rgba(244,247,251,.88) 8%,rgba(244,247,251,.35) 18%,rgba(244,247,251,0) 32%),url('/about-image/about-1.jpeg') center 28%/cover no-repeat}.about-page .hero-strap{background:var(--navy);color:#eef6fc;position:relative;z-index:2}.about-page .hero-strap .container{padding:11px 0;display:flex;align-items:center;justify-content:center;gap:18px;font-size:12px;letter-spacing:.3px;flex-wrap:wrap}.about-page .hero-strap b{color:#ffb37e}
.about-page .section{padding:31px 0}.about-page .section-title{font-size:clamp(25px,2.8vw,33px);line-height:1.16;letter-spacing:-.7px;margin:7px 0 11px}.about-page .section-intro{font-size:14px;color:var(--text);margin:0}.about-page .two-cols{display:grid;grid-template-columns:1fr 1.05fr;gap:32px;align-items:stretch}.about-page .story{padding:10px 25px 9px 0;border-right:1px solid var(--border)}.about-page .story p,.about-page .mission p{color:var(--text);max-width:570px}.about-page .mission{background:var(--pale);padding:25px 30px;border-radius:17px;display:flex;gap:22px;align-items:center}.about-page .mission .mountain{width:90px;flex:none;color:#1c6e9d}.about-page .mission h3{font-size:24px;line-height:1.13;margin:8px 0 10px}.about-page .mission p{font-size:13px;margin:0}
.about-page .journey{background:#fff}.about-page .journey-head{text-align:center;margin:0 auto 22px;max-width:800px}.about-page .journey-head h2{margin:0;font-size:26px}.about-page .journey-head .orange-rule{margin:10px auto 0}.about-page .journey-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}.about-page .journey-card{position:relative;background:#edf4fb;border-radius:17px;padding:23px 20px;min-height:166px}.about-page .journey-card:nth-child(even){background:#eff8f7}.about-page .journey-card h3{font-size:22px;margin:5px 0 7px}.about-page .journey-card p{margin:0;font-size:13px;line-height:1.42;color:#34495d}.about-page .symbol{font-size:32px;line-height:1;color:#17649b;font-weight:800}.about-page .journey-card:nth-child(even) .symbol{color:#138472}
.about-page .difference{background:linear-gradient(90deg,#f0f6fc,#f9fbfe);border-radius:17px;padding:22px 25px;display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:12px;align-items:center}.about-page .diff-item{display:flex;gap:12px;align-items:center;padding:0 14px;border-right:1px solid #c4d3df}.about-page .diff-item:first-child{padding-left:0}.about-page .diff-item b{line-height:1.2;display:block;font-size:15px}.about-page .diff-item small{font-size:11.5px;color:var(--text);display:block;margin-top:6px}.about-page .diff-item .symbol{font-size:30px;color:var(--orange)}.about-page .impact-chip{background:var(--navy);color:white;padding:18px 22px;border-radius:13px;text-align:center;min-width:165px}.about-page .impact-chip span{display:block;text-transform:uppercase;font-size:11px;color:#ffc797;letter-spacing:.7px;font-weight:750}.about-page .impact-chip strong{font-size:27px;display:block}.about-page .impact-chip small{display:block;font-size:11px}
.about-page .leaders-head{text-align:center;margin-bottom:20px}.about-page .leaders-head h2{margin:0 0 6px}.about-page .leaders-head .orange-rule{margin:10px auto 0}.about-page .leaders-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:15px}.about-page .leader-card{border:1px solid var(--border);border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 6px 20px #0b24410b}.about-page .leader-photo{height:175px;background:linear-gradient(135deg,#dce7f1,#f3f6f9);display:flex;align-items:center;justify-content:center;color:#587792;font-size:38px;font-weight:850;position:relative}.about-page .leader-photo img{width:100%;height:100%;object-fit:cover;object-position:center 30%}.about-page .leader-photo .photo-note{position:absolute;bottom:0;width:100%;background:#092b4db8;color:#fff;text-align:center;font-size:10px;padding:5px}.about-page .leader-body{padding:14px 12px 16px}.about-page .leader-body h3{font-size:17px;line-height:1.16;margin:0 0 5px}.about-page .leader-body .designation{font-size:12px;color:#b85720;font-weight:800;line-height:1.27;min-height:31px}.about-page .leader-body p{font-size:12px;line-height:1.47;color:var(--text);margin:10px 0 0}.about-page .leader-body button{font-size:12px;background:transparent;border:0;color:#d36420;text-decoration:underline;padding:8px 0 0;cursor:pointer;font-weight:800}.about-page .extra-bio[hidden]{display:none}
.about-page .links-title{text-align:center;font-size:24px;margin:0 0 17px}.about-page .links-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.about-page .link-tile{background:#eaf3ff;border-radius:13px;padding:15px;display:flex;align-items:center;gap:12px;font-weight:800;font-size:13px;min-height:64px}.about-page .link-tile .symbol{font-size:24px}.about-page .link-tile i{margin-left:auto;font-style:normal}.about-page .link-tile:hover{background:#dbeaff}
.about-page .cta{background:var(--navy);color:#fff;border-radius:20px;padding:30px 34px;margin:10px auto 31px;display:flex;align-items:center;justify-content:space-between;gap:24px;position:relative;overflow:hidden}.about-page .cta:after{content:"";position:absolute;right:-30px;bottom:-85px;width:230px;height:190px;border-radius:50%;border:24px solid #ffffff0e;pointer-events:none}.about-page .cta h2{margin:0 0 5px;font-size:29px}.about-page .cta h2 span{color:#ffa445}.about-page .cta p{margin:0;color:#d4e7f4;font-size:13px}.about-page .cta-actions{display:flex;gap:12px;position:relative;z-index:1;flex-wrap:wrap}.about-page .footer{background:var(--navy-dark);color:#fff;padding:25px 0}.about-page .foot-inner{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}.about-page .foot-links{display:flex;gap:20px;font-size:12px;flex-wrap:wrap}.about-page .foot-links a:hover{color:#ffc8a6}.about-page .foot-contact{font-size:12px;color:#d6e5ef;margin-top:10px}
@media(max-width:1100px){.about-page .nav-links{gap:14px}.about-page .leaders-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.about-page .difference{grid-template-columns:repeat(3,1fr)}.about-page .impact-chip{grid-column:1/-1}.about-page .diff-item:nth-child(3){border:0}}
@media(max-width:780px){.about-page .menu-btn{display:block}.about-page .nav-links{display:none;position:absolute;left:0;right:0;top:72px;background:var(--navy-dark);padding:20px 25px;flex-direction:column;align-items:flex-start}.about-page .nav-links.open{display:flex}.about-page .nav-dd{width:100%}.about-page .nav-dd-trigger{width:100%;justify-content:space-between}.about-page .nav-dd-menu{position:static;width:100%;max-height:none;box-shadow:none;border:0;border-left:2px solid #ffffff33;border-radius:0;background:transparent;padding:4px 0 4px 10px}.about-page .dd-group-title{color:#fff}.about-page .dd-link{color:#d8e6f0}.about-page .dd-link:hover{background:#ffffff12;color:#ffc19b}.about-page .hero-layout{grid-template-columns:1fr;min-height:auto}.about-page .hero-copy{padding:28px 0 22px;max-width:none}.about-page .hero-photo{width:100%;min-width:0;min-height:300px;margin:0;background:linear-gradient(180deg,#f4f7fb 0%,rgba(244,247,251,.18) 18%,rgba(244,247,251,0) 36%),url('/about-image/about-1.jpeg') center 28%/cover no-repeat}.about-page .two-cols{grid-template-columns:1fr}.about-page .story{border:0;padding:0}.about-page .journey-grid{grid-template-columns:repeat(2,1fr)}.about-page .difference{grid-template-columns:1fr}.about-page .diff-item{border-right:0;border-bottom:1px solid #d0dfe9;padding:12px 0}.about-page .impact-chip{grid-column:auto}.about-page .leaders-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.about-page .links-grid{grid-template-columns:repeat(2,1fr)}.about-page .cta{flex-direction:column;align-items:flex-start}}
@media(max-width:480px){.about-page .container{width:calc(100% - 28px)}.about-page .hero h1{font-size:37px}.about-page .journey-grid,.about-page .leaders-grid,.about-page .links-grid{grid-template-columns:1fr}.about-page .leader-card{display:grid;grid-template-columns:36% 64%}.about-page .leader-photo{height:100%;min-height:185px}.about-page .leader-body{padding:13px}.about-page .mission{flex-direction:column;align-items:flex-start}.about-page .cta{padding:25px}.about-page .cta-actions,.about-page .cta .button{width:100%}}
@media(prefers-reduced-motion:reduce){.about-page *{scroll-behavior:auto!important;transition:none!important}}`;

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sailajaOpen, setSailajaOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [roadmapsOpen, setRoadmapsOpen] = useState(false);
  const closeMenu = () => { setMenuOpen(false); setAiOpen(false); setSkillsOpen(false); setRoadmapsOpen(false); };

  return (
    <div className="about-page">
      <style dangerouslySetInnerHTML={{ __html: ABOUT_CSS }} />
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/" aria-label="MentorMe home">
            <Image src="/new-home-page-logo/logo%20(1).png" alt="MentorMe symbol" width={43} height={44} />
            <span><strong>MentorMe</strong><small>Turning Passions into Professions</small></span>
          </Link>
          <button className="menu-btn" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((v) => !v)}>☰</button>
          <nav id="site-nav" className={`nav-links${menuOpen ? " open" : ""}`} aria-label="Main navigation">
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/about" aria-current="page" onClick={closeMenu}>About Us</Link>
            <Link href="/products" onClick={closeMenu}>Products</Link>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={aiOpen} onClick={() => { setAiOpen(v=>!v); setSkillsOpen(false); setRoadmapsOpen(false); }}>AI Learning Hub <span aria-hidden="true">▾</span></button>
              <div className={`nav-dd-menu${aiOpen ? " open" : ""}`}>
                <div className="dd-group-title">1. K-12 Students</div>
                <div className="dd-sub">
                  <Link href="/programs/ai-foundations-k12" className="dd-link" onClick={closeMenu}>AI Foundations for School Students</Link>
                  <Link href="/programs/generative-ai-k12" className="dd-link" onClick={closeMenu}>Generative AI &amp; Prompt Engineering for Students</Link>
                  <Link href="/programs/robotics-fundamentals-k12" className="dd-link" onClick={closeMenu}>AI + Robotics Explorer Program</Link>
                </div>
                <div className="dd-group-title">2. College Students</div>
                <div className="dd-sub">
                  <Link href="/programs/ai-career-accelerator" className="dd-link" onClick={closeMenu}>AI Career Accelerator Program</Link>
                  <Link href="/programs/ai-data-analytics" className="dd-link" onClick={closeMenu}>AI &amp; Data Analytics Professional Program</Link>
                  <Link href="/programs/ai-business-management" className="dd-link" onClick={closeMenu}>AI for Business, Finance &amp; Management</Link>
                </div>
                <div className="dd-group-title">3. Corporate Professionals</div>
                <div className="dd-sub">
                  <Link href="/programs/generative-ai-workplace" className="dd-link" onClick={closeMenu}>Generative AI for Workplace Productivity</Link>
                  <Link href="/programs/ai-finance-accounting" className="dd-link" onClick={closeMenu}>AI for Finance &amp; Accounting Professionals</Link>
                  <Link href="/programs/ai-leadership" className="dd-link" onClick={closeMenu}>AI Leadership &amp; Digital Transformation</Link>
                </div>
              </div>
            </div>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={skillsOpen} onClick={() => { setSkillsOpen(v=>!v); setAiOpen(false); setRoadmapsOpen(false); }}>21st Century Skills Hub <span aria-hidden="true">▾</span></button>
              <div className={`nav-dd-menu${skillsOpen ? " open" : ""}`}>
                <div className="dd-group-title">1. K-12 Students</div>
                <div className="dd-sub">
                  <Link href="/programs/critical-thinking-k12" className="dd-link" onClick={closeMenu}>Critical Thinking &amp; Problem Solving</Link>
                  <Link href="/programs/public-speaking-k12" className="dd-link" onClick={closeMenu}>Public Speaking</Link>
                  <Link href="/programs/robotics-fundamentals-k12" className="dd-link" onClick={closeMenu}>Robotics Fundamentals</Link>
                </div>
                <div className="dd-group-title">2. College Students</div>
                <div className="dd-sub">
                  <Link href="/programs/data-analytics-college" className="dd-link" onClick={closeMenu}>Data Analytics</Link>
                  <Link href="/programs/digital-marketing-college" className="dd-link" onClick={closeMenu}>Digital Marketing</Link>
                  <Link href="/programs/financial-modelling-college" className="dd-link" onClick={closeMenu}>Financial Modelling</Link>
                </div>
                <div className="dd-group-title">3. Corporate Professionals</div>
                <div className="dd-sub">
                  <Link href="/programs/leadership-development-corporate" className="dd-link" onClick={closeMenu}>Leadership Development</Link>
                  <Link href="/programs/project-management-corporate" className="dd-link" onClick={closeMenu}>Project Management</Link>
                  <Link href="/programs/financial-analysis-corporate" className="dd-link" onClick={closeMenu}>Financial Analysis</Link>
                </div>
                <div className="dd-group-title">4. Entrepreneurship</div>
                <div className="dd-sub"><Link href="/programs/entrepreneurship" className="dd-link" onClick={closeMenu}>Free Entrepreneurship Material</Link></div>
              </div>
            </div>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={roadmapsOpen} onClick={() => { setRoadmapsOpen(v=>!v); setAiOpen(false); setSkillsOpen(false); }}>Career Roadmaps <span aria-hidden="true">▾</span></button>
              <div className={`nav-dd-menu${roadmapsOpen ? " open" : ""}`}>
                <div className="dd-group-title">Career Roadmaps (250+)</div>
                <div className="dd-sub">
                  <Link href="/career-library/engineering-technology" className="dd-link" onClick={closeMenu}>1] Engineering &amp; Technology</Link>
                  <Link href="/career-library/medicine-healthcare" className="dd-link" onClick={closeMenu}>2] Medicine &amp; Healthcare</Link>
                  <Link href="/career-library/commerce-finance-accounting" className="dd-link" onClick={closeMenu}>3] Commerce, Finance &amp; Accounting</Link>
                  <Link href="/career-library/management-business" className="dd-link" onClick={closeMenu}>4] Management &amp; Business</Link>
                  <Link href="/career-library/design-creative" className="dd-link" onClick={closeMenu}>5] Design &amp; Creative</Link>
                  <Link href="/career-library/law-governance" className="dd-link" onClick={closeMenu}>6] Law &amp; Governance</Link>
                  <Link href="/career-library/architecture-construction" className="dd-link" onClick={closeMenu}>7] Architecture &amp; Construction</Link>
                  <Link href="/career-library/science-research" className="dd-link" onClick={closeMenu}>8] Science &amp; Research</Link>
                  <Link href="/career-library/emerging-careers" className="dd-link" onClick={closeMenu}>9] Emerging Careers</Link>
                </div>
              </div>
            </div>

            <Link href="/blogs" onClick={closeMenu}>Blogs</Link>
            <Link href="/contact" onClick={closeMenu}>Contact Us</Link>
            <Link href="/login" onClick={closeMenu} style={{ marginLeft: 6, fontWeight: 700 }}>Login / Register</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-layout">
            <div className="hero-copy">
              <div className="eyebrow">About MentorMe</div>
              <h1>Turning Passions <em>into Professions.</em></h1>
              <p>Career intelligence, expert guidance and future-ready skills — helping every learner discover possibilities and build a meaningful future.</p>
              <div><Link className="button orange" href="/products">Explore Our Programs <span aria-hidden="true">→</span></Link></div>
            </div>
            <div className="hero-photo" role="img" aria-label="Mentor guiding students through a visual path from interests to future careers"></div>
          </div>
        </section>
        <div className="hero-strap"><div className="container"><span>Self-discovery</span><b>→</b><span>Career exploration</span><b>→</b><span>Expert guidance</span><b>→</b><span>Employability</span></div></div>

        <section className="container section two-cols">
          <div className="story">
            <div className="eyebrow">Our story</div>
            <h2 className="section-title">Guidance for a future that fits.</h2>
            <p>MentorMe was founded in Hyderabad with a simple belief — every student can build a meaningful career when they have the right awareness, guidance and support at the right time. Today, we work with schools and colleges to help learners discover their strengths, explore careers and prepare for future opportunities.</p>
          </div>
          <div className="mission">
            <svg className="mountain" viewBox="0 0 110 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 87 36 48l16 19L75 29l30 58M75 29V8m0 0h21l-7 9 7 9H75"/></svg>
            <div>
              <div className="eyebrow">Our mission</div>
              <h3>From Self-Discovery to Employability.</h3>
              <p>To support students at every stage of their journey — from understanding themselves to preparing for academic, career and real-world opportunities.</p>
            </div>
          </div>
        </section>

        <section className="container section journey">
          <div className="journey-head">
            <h2>Our Approach: A Structured, Science-Informed Career Journey</h2>
            <div className="orange-rule"></div>
            <p className="section-intro">We combine structured assessments, AI insights, expert counselling and personalised roadmaps.</p>
          </div>
          <div className="journey-grid">
            <article className="journey-card"><div className="symbol" aria-hidden="true">⌕</div><h3>Discover</h3><p>Understand interests, aptitude, personality and potential through structured assessments.</p></article>
            <article className="journey-card"><div className="symbol" aria-hidden="true">◈</div><h3>Explore</h3><p>Explore suitable career paths, courses and educational opportunities.</p></article>
            <article className="journey-card"><div className="symbol" aria-hidden="true">♣</div><h3>Guide</h3><p>Receive expert counselling and personalised recommendations based on your profile.</p></article>
            <article className="journey-card"><div className="symbol" aria-hidden="true">↗</div><h3>Prepare</h3><p>Build future-ready skills and confidence for college, careers and placements.</p></article>
          </div>
        </section>

        <section className="container section">
          <div className="difference">
            <div className="diff-item"><span className="symbol" aria-hidden="true">▤</span><div><b>Assessments + Career Intelligence</b><small>Personalised, data-informed career insights.</small></div></div>
            <div className="diff-item"><span className="symbol" aria-hidden="true">♧</span><div><b>Expert Mentorship</b><small>Guidance from education and industry professionals.</small></div></div>
            <div className="diff-item"><span className="symbol" aria-hidden="true">▒</span><div><b>Skills &amp; Employability</b><small>Practical, role-relevant skills and placement preparation.</small></div></div>
            <div className="impact-chip"><span>Our impact</span><strong>40+</strong><small>Schools &amp; Colleges</small><strong>3 Years</strong><small>of operations</small></div>
          </div>
        </section>

        <section className="container section" id="leadership">
          <div className="leaders-head">
            <div className="eyebrow">Our leadership</div>
            <h2 className="section-title">People Behind the Purpose</h2>
            <p className="section-intro">Experience across education, consulting, leadership, technology and career development.</p>
            <div className="orange-rule"></div>
          </div>
          <div className="leaders-grid">
            <article className="leader-card"><div className="leader-photo"><Image src="/about-image/VK.jpeg" alt="Vijay Kiran Agastya" fill sizes="(max-width: 480px) 36vw, (max-width: 780px) 45vw, 220px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /></div><div className="leader-body"><h3>Vijay Kiran Agastya</h3><div className="designation">Co-Founder &amp; Managing Director</div><p>Leads MentorMe’s vision and growth, with a focus on building meaningful career opportunities. Former finance vice president with Big Four experience.</p></div></article>
            <article className="leader-card"><div className="leader-photo"><Image src="/about-image/SK.jpeg" alt="Sirisha Kode" fill sizes="(max-width: 480px) 36vw, (max-width: 780px) 45vw, 220px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /></div><div className="leader-body"><h3>Sirisha Kode</h3><div className="designation">Co-Founder &amp; COO</div><p>Leads high-quality, student-centred delivery and operations across schools, colleges and partner programmes.</p></div></article>
            <article className="leader-card"><div className="leader-photo"><Image src="/about-image/SV.jpeg" alt="Santhi Vedula" fill sizes="(max-width: 480px) 36vw, (max-width: 780px) 45vw, 220px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /></div><div className="leader-body"><h3>Santhi Vedula</h3><div className="designation">Advisor – Academic Leadership</div><p>Brings academic and industry insights that help shape MentorMe’s approach to teaching and learning.</p></div></article>
            <article className="leader-card"><div className="leader-photo"><Image src="/about-image/DS.jpeg" alt="Dr Sailaja" fill sizes="(max-width: 480px) 36vw, (max-width: 780px) 45vw, 220px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /></div><div className="leader-body"><h3>Dr Sailaja</h3><div className="designation">Advisor – Corporate Learning &amp; Leadership Development</div><p>33 years of experience across industry, academia and government, with expertise in leadership, HR and organisational development.</p><button type="button" className="bio-button" aria-expanded={sailajaOpen} aria-controls="sailaja-bio" onClick={() => setSailajaOpen((v) => !v)}>{sailajaOpen ? "Read Less" : "Read More"}</button><p className="extra-bio" id="sailaja-bio" hidden={!sailajaOpen}>Her qualifications include two PhDs, three master&apos;s degrees and two postgraduate diplomas. She is also a leadership coach, speaker and facilitator.</p></div></article>
            <article className="leader-card"><div className="leader-photo" aria-label="Photo of Sasi Kumar Gantha coming soon">SG<div className="photo-note">Photo coming soon</div></div><div className="leader-body"><h3>Sasi Kumar Gantha</h3><div className="designation">Advisor – Technology &amp; Digital Growth</div><p>24 years in technology and digital marketing, advising global businesses with particular expertise in the education sector.</p></div></article>
          </div>
        </section>

        <section className="container section">
          <h2 className="links-title">Explore More from MentorMe</h2>
          <div className="links-grid">
            <Link className="link-tile" href="/career-library/engineering-technology"><span className="symbol" aria-hidden="true">▣</span>Career Library<i aria-hidden="true">→</i></Link>
            <Link className="link-tile" href="/products"><span className="symbol" aria-hidden="true">▤</span>Assessments &amp; AI Skills<i aria-hidden="true">→</i></Link>
            <Link className="link-tile" href="/products"><span className="symbol" aria-hidden="true">✈</span>Career Pathways<i aria-hidden="true">→</i></Link>
            <Link className="link-tile" href="/contact"><span className="symbol" aria-hidden="true">⌂</span>Institutional Solutions<i aria-hidden="true">→</i></Link>
          </div>
        </section>

        <section className="container cta">
          <div><h2>Let&apos;s Build a Clearer <span>Career Path.</span></h2><p>Explore our programmes for students or partner with us for your institution.</p></div>
          <div className="cta-actions"><Link className="button white" href="/products">Explore Our Programs →</Link><a className="button orange" href="https://wa.me/918188824440?text=I%20would%20like%20to%20discuss%20partnering%20with%20MentorMe">Partner With Us →</a></div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="foot-inner">
            <Link className="brand" href="/"><Image src="/new-home-page-logo/logo%20(1).png" alt="MentorMe logo" width={43} height={44} /><span><strong>MentorMe</strong><small>Turning Passions into Professions</small></span></Link>
            <nav className="foot-links" aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/products">Products</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link></nav>
          </div>
          <div className="foot-contact">Hyderabad, India &nbsp; | &nbsp; <a href="tel:+918188824440">+91 81888 24440</a> &nbsp; | &nbsp; <a href="https://www.mentormeright.com/">www.mentormeright.com</a></div>
        </div>
      </footer>
    </div>
  );
}

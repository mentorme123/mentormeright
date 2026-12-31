"use client";

import Link from "next/link";
import { useState } from "react";

const STREAMS = {
  mpc: {
    title: "MPC · Mathematics, Physics & Chemistry",
    text: "Explore engineering, computing, data, technology and physical sciences. Biology-dependent careers are excluded.",
  },
  bpc: {
    title: "BPC · Biology, Physics & Chemistry",
    text: "Explore medicine, allied healthcare, biotechnology and life sciences. Mathematics-dependent careers are excluded.",
  },
  mbpc: {
    title: "MBPC · Mathematics, Biology, Physics & Chemistry",
    text: "Explore both mathematics- and biology-oriented science career pathways, subject to individual interests and aptitude.",
  },
} as const;

type StreamKey = keyof typeof STREAMS;

const SCIENCE_CSS = `
.science-page{--navy:#102e47;--deep:#0d263b;--ink:#142e4b;--orange:#ec690d;--orange2:#f98513;--pale:#f6f9fc;--cream:#fff6ee;--line:#dbe4ed;--muted:#526779;--blue:#eaf3fb;--radius:18px;margin:0;min-height:100vh;font:15px/1.5 Inter,"Segoe UI",Arial,sans-serif;color:var(--ink);background:#fff;scroll-behavior:smooth}
.science-page *,.science-page *::before,.science-page *::after{box-sizing:border-box}
.science-page a{text-decoration:none;color:inherit}
.science-page img{max-width:100%;display:block}
.science-page button{font:inherit;cursor:pointer}
.science-page .container{width:min(1160px,calc(100% - 40px));margin-inline:auto}
.science-page .site-header{background:var(--navy);color:white;position:sticky;top:0;z-index:40}
.science-page .navbar{display:flex;align-items:center;justify-content:flex-start;gap:24px;min-height:68px}
.science-page .brand{display:flex;align-items:center;gap:9px;flex:0 0 auto;margin-right:0}
.science-page .brand img{width:84px;height:auto;object-fit:contain}
.science-page .brand-name{display:block;font-size:25px;line-height:1;font-weight:850;letter-spacing:-1px}
.science-page .brand-line{display:block;font-size:9px;line-height:1.5;white-space:nowrap}
.science-page .nav-links{display:flex;align-items:center;gap:21px;font-size:13px;font-weight:650;margin-left:auto}
.science-page .nav-links a:hover,.science-page .nav-links a:focus-visible{color:#ffd0ac}
.science-page .nav-links [aria-current="page"]{border-bottom:3px solid var(--orange);padding-bottom:8px}
.science-page .nav-contact{background:var(--orange);padding:9px 19px;border-radius:40px;color:white!important}
.science-page .menu-toggle{display:none;background:none;color:white;border:1px solid #9cabb7;border-radius:8px;padding:5px 11px;font-size:23px}
.science-page .breadcrumb{font-size:12px;color:#55697b;padding:14px 0 0}
.science-page .breadcrumb a:hover{color:var(--orange)}
.science-page .hero{background:linear-gradient(105deg,#fff 0%,#f6f9fc 46%,#dbeafa 100%);overflow:hidden}
.science-page .hero-grid{display:grid;grid-template-columns:49% 51%;align-items:center;min-height:377px}
.science-page .hero-copy{position:relative;z-index:2;padding:22px 0 32px}
.science-page .hero h1{font-size:clamp(32px,4vw,53px);line-height:1.06;letter-spacing:-1.7px;margin:8px 0 10px;font-weight:850}
.science-page .hero h1 span{display:block;color:var(--orange);font-size:.70em;letter-spacing:-.8px;margin-top:11px}
.science-page .hero p{font-size:16px;max-width:495px;line-height:1.48;margin:14px 0 20px}
.science-page .kicker{text-transform:uppercase;letter-spacing:1.2px;color:#183d62;font-size:12px;font-weight:800}
.science-page .underline{width:70px;height:3px;background:var(--orange);border-radius:5px;margin-top:8px}
.science-page .hero-actions{display:flex;gap:11px;flex-wrap:wrap}
.science-page .btn{border-radius:30px;padding:11px 19px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:9px;font-size:14px;font-weight:750;transition:transform .18s,box-shadow .18s;border:1.5px solid transparent}
.science-page .btn:hover{transform:translateY(-2px);box-shadow:0 7px 15px #12304a20}
.science-page .btn:focus-visible,.science-page a:focus-visible,.science-page button:focus-visible{outline:3px solid #ffae6a;outline-offset:3px}
.science-page .btn-primary{color:#fff;background:linear-gradient(120deg,var(--orange2),#e95807)}
.science-page .btn-outline{color:var(--ink);background:#fff;border-color:#36516a}
.science-page .btn-outline-light{color:#fff;border-color:#fff;background:transparent}
.science-page .hero-image{height:370px;width:100%;object-fit:contain;object-position:center right;filter:drop-shadow(0 6px 14px #17395314)}
.science-page .benefits{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:17px 8px;background:linear-gradient(120deg,#f5f7fa,#eaf3fb);border-radius:18px;margin-top:16px}
.science-page .benefit{padding:0 12px;text-align:center;border-right:1px solid #b9c9da;min-height:130px;display:flex;align-items:center;flex-direction:column;justify-content:center}
.science-page .benefit:last-child{border:0}
.science-page .benefit-icon{font-size:31px;color:var(--orange);line-height:1.2}
.science-page .benefit:nth-child(even) .benefit-icon{color:#1b6f86}
.science-page .benefit h3{font-size:14px;margin:7px 0 4px;line-height:1.2}
.science-page .benefit p{font-size:12px;color:#486073;line-height:1.35;margin:0}
.science-page .testimonials{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin:18px auto 0}
.science-page .testimonial{display:flex;gap:15px;align-items:center;padding:18px;background:#f6f8fc;border:1px solid #e5e9ef;border-radius:16px;min-height:128px}
.science-page .testimonial:nth-child(2){background:#fff7f1}
.science-page .avatar{background:#e0e8f0;color:#5f7181;font-size:33px;display:grid;place-items:center;width:78px;height:78px;border-radius:50%;flex-shrink:0}
.science-page .quote{font-size:13px;font-style:italic;margin:0 0 8px}
.science-page .quote:before{content:'“';color:var(--orange);font:bold 28px Georgia;vertical-align:-6px;margin-right:3px}
.science-page .testimonial strong{display:block;font-size:12px}
.science-page .testimonial small{display:block;color:var(--muted);font-size:11px}
.science-page .placeholder-note{font-size:11px;color:#687d8a;margin:3px 0 0}
.science-page .section{padding:31px 0 0}
.science-page .section-title{font-size:29px;letter-spacing:-.7px;line-height:1.14;margin:0 0 16px}
.science-page .section-title:after{content:"";display:block;width:73px;height:3px;background:var(--orange);margin-top:9px}
.science-page .section-lead{font-size:14px;color:var(--muted);max-width:650px;margin:-3px 0 17px}
.science-page .features-layout{display:grid;grid-template-columns:58% 42%;gap:24px;align-items:center}
.science-page .feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.science-page .feature{display:flex;gap:9px;align-items:flex-start;min-height:88px;border:1px solid #e8ecf0;border-radius:14px;background:#fbfbfc;padding:12px 9px}
.science-page .feature:nth-child(3n+2){background:var(--cream)}
.science-page .feature-icon{font-size:25px;color:var(--orange);line-height:1.1;flex:0 0 28px}
.science-page .feature h3{margin:0;font-size:12.5px;line-height:1.2}
.science-page .feature p{font-size:10.5px;line-height:1.38;margin:4px 0 0;color:var(--muted)}
.science-page .report-img{width:100%;max-height:410px;object-fit:contain;filter:drop-shadow(0 8px 15px #0d2e4c1f)}
.science-page .stream-box{margin:16px 0 0;padding:17px 21px;border-radius:17px;border:1px solid #d9e7f2;background:linear-gradient(100deg,#f3f8fc,#fffaf5)}
.science-page .stream-box h3{font-size:19px;margin:0 0 7px}
.science-page .stream-box p{margin:0 0 12px;font-size:13px;color:var(--muted)}
.science-page .stream-tabs{display:flex;gap:8px;flex-wrap:wrap}
.science-page .stream-tab{border:1px solid #bbcddd;border-radius:25px;padding:8px 19px;color:#244b6b;background:white;font-weight:800}
.science-page .stream-tab[aria-pressed="true"]{background:var(--navy);color:#fff;border-color:var(--navy)}
.science-page .stream-result{margin-top:12px;border-left:3px solid var(--orange);padding-left:12px;font-size:13px;min-height:45px}
.science-page .stream-result strong{display:block}
.science-page .audience{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}
.science-page .audience-card{display:flex;align-items:center;gap:13px;padding:18px;border-radius:16px;background:#f7f8fa}
.science-page .audience-card:nth-child(2){background:#fff6f0}
.science-page .audience-card:nth-child(3){background:#eff5fb}
.science-page .audience-icon{font-size:35px;color:var(--orange);flex:0 0 41px}
.science-page .audience h3{font-size:16px;margin:0 0 5px}
.science-page .audience p{font-size:12px;color:var(--muted);margin:0}
.science-page .process{display:grid;grid-template-columns:22% 78%;gap:12px;align-items:center;background:linear-gradient(110deg,#fff,#f5f8fc);border-radius:19px;margin:27px auto 0;padding:18px}
.science-page .process .section-title{margin:0}
.science-page .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.science-page .step{position:relative;padding:10px 12px;background:white;border-radius:14px;text-align:center;min-height:123px;border:1px solid #e8ebf0}
.science-page .step:not(:last-child):after{content:'›';position:absolute;right:-12px;top:34%;font-size:29px;font-weight:800;color:var(--orange);z-index:2}
.science-page .step-num{width:27px;height:27px;background:var(--orange);border-radius:50%;display:grid;place-items:center;color:white;font-weight:900;margin:auto}
.science-page .step-icon{display:block;font-size:23px;color:#1f527a;margin:5px 0}
.science-page .step h3{font-size:13px;margin:4px 0 2px}
.science-page .step p{font-size:11px;line-height:1.3;color:var(--muted);margin:0}
.science-page .cta{background:linear-gradient(110deg,#153b58,#10283f);color:#fff;border-radius:20px;margin-top:27px;padding:25px 31px;display:flex;align-items:center;justify-content:space-between;gap:22px}
.science-page .cta h2{font-size:26px;max-width:420px;line-height:1.18;margin:0 0 5px}
.science-page .cta p{margin:0;font-size:13px;color:#dfeaf2}
.science-page .cta-buttons{display:flex;gap:10px;flex-wrap:wrap}
.science-page footer{margin-top:25px;background:var(--deep);color:#fff;padding:20px 0 25px}
.science-page .footer-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.science-page .footer-links,.science-page .footer-contact{display:flex;gap:17px;flex-wrap:wrap;font-size:12px}
.science-page .footer-contact{border-top:1px solid #ffffff30;padding-top:12px;margin-top:13px;color:#dfe9ef}
.science-page .dev-note{font-size:11px;margin-top:12px;color:#b8ccdc}
@media(max-width:980px){.science-page .nav-links{gap:11px;font-size:11px}.science-page .hero-grid{grid-template-columns:52% 48%}.science-page .hero h1{font-size:42px}.science-page .features-layout{grid-template-columns:1fr 37%}.science-page .feature-grid{grid-template-columns:repeat(2,1fr)}.science-page .benefit{padding:0 7px}}
@media(max-width:760px){.science-page .menu-toggle{display:block}.science-page .nav-contact{margin-left:auto}.science-page .nav-links{display:none;position:absolute;top:68px;left:0;right:0;background:var(--navy);padding:20px 24px;flex-direction:column;align-items:flex-start;box-shadow:0 12px 20px #102d4a2b}.science-page .nav-links.open{display:flex}.science-page .hero-grid{grid-template-columns:1fr}.science-page .hero-copy{padding-bottom:3px}.science-page .hero-image{height:auto;max-height:330px;margin-inline:auto}.science-page .benefits{grid-template-columns:repeat(3,1fr)}.science-page .benefit:nth-child(3){border:0}.science-page .benefit:nth-child(n+4){border-top:1px solid #c8d5e0;padding-top:10px}.science-page .testimonials{grid-template-columns:1fr}.science-page .features-layout{grid-template-columns:1fr}.science-page .report-img{max-height:330px}.science-page .audience{grid-template-columns:1fr}.science-page .process{grid-template-columns:1fr}.science-page .cta{flex-direction:column;align-items:flex-start}}
@media(max-width:520px){.science-page .container{width:calc(100% - 28px)}.science-page .brand-name{font-size:20px}.science-page .brand-line{font-size:8px}.science-page .brand img{width:60px;height:auto}.science-page .nav-contact{font-size:11px;padding:7px 11px}.science-page .hero h1{font-size:35px}.science-page .hero-actions .btn{width:100%}.science-page .benefits{grid-template-columns:repeat(2,1fr)}.science-page .benefit:nth-child(2n){border:0}.science-page .benefit:nth-child(3){border-right:1px solid #c8d5e0}.science-page .benefit:last-child{grid-column:1/-1}.science-page .feature-grid{grid-template-columns:1fr 1fr}.science-page .feature{padding:11px 7px}.science-page .steps{grid-template-columns:1fr 1fr}.science-page .step:nth-child(2):after{display:none}.science-page .cta-buttons,.science-page .cta-buttons .btn{width:100%}}
@media(prefers-reduced-motion:reduce){.science-page .btn{transition:none}}
`;

export default function ScienceAssessmentPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stream, setStream] = useState<StreamKey>("mpc");

  return (
    <div className="science-page">
      <style dangerouslySetInnerHTML={{ __html: SCIENCE_CSS }} />
      <header className="site-header">
        <div className="container navbar">
          <Link className="brand" href="/" aria-label="MentorMe home">
            <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe white logo" />
            <span>
              <span className="brand-name">MentorMe</span>
              <span className="brand-line">Turning Passions into Professions</span>
            </span>
          </Link>
          <button className="menu-toggle" type="button" aria-controls="site-nav" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen((v) => !v)}>☰</button>
          <nav className={`nav-links${menuOpen ? " open" : ""}`} id="site-nav" aria-label="Main navigation">
            <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/products" aria-current="page" onClick={() => setMenuOpen(false)}>Product</Link>
          </nav>
          <a className="nav-contact" href="https://wa.me/918188824440?text=I%20would%20like%20to%20contact%20MentorMe%20about%20Science%20Assessment" target="_blank" rel="noopener noreferrer">Contact Us</a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="container">
            <div className="breadcrumb"><Link href="/">Home</Link> › <Link href="/products">Products</Link> › Science Assessment</div>
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="kicker">MentorMe Science Career Assessment</div>
                <div className="underline"></div>
                <h1>Science Assessment <span>For MPC / BPC / MBPC Students</span></h1>
                <p>Discover your strengths, interests and science career pathways — from engineering and medicine to biotechnology, research, data and technology, renewable energy and applied sciences.</p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="/MentorMe_Science_Career_Intelligence_v2_Enhanced_Report.html">Take Assessment Now →</a>
                  <a className="btn btn-outline" href="#report">View Sample Report ▷</a>
                </div>
              </div>
              <img className="hero-image" src="/scince/S2.jpeg" alt="Science student with microscope and future science careers including healthcare, engineering, software and research" width={1264} height={602} />
            </div>
          </div>
        </section>

        <section className="container benefits" aria-label="Five key benefits">
          <div className="benefit"><div className="benefit-icon">◎</div><h3>Discover Strengths</h3><p>Understand your skills and natural abilities.</p></div>
          <div className="benefit"><div className="benefit-icon">⚗</div><h3>Explore Science Careers</h3><p>Discover options across science and technology.</p></div>
          <div className="benefit"><div className="benefit-icon">↗</div><h3>Choose the Right Path</h3><p>Focus on pathways matching your chosen subjects.</p></div>
          <div className="benefit"><div className="benefit-icon">▤</div><h3>Build an Academic Roadmap</h3><p>Plan courses, entrance tests and milestones.</p></div>
          <div className="benefit"><div className="benefit-icon">✓</div><h3>Make Better Decisions</h3><p>Evaluate next steps with greater clarity.</p></div>
        </section>

        <section className="container testimonials" aria-label="Testimonials awaiting approval">
          <article className="testimonial"><div className="avatar" aria-hidden="true">👩‍🎓</div><div><p className="quote">[Insert an approved Science Assessment student testimonial here.]</p><strong>Student testimonial</strong><small>Name, class / stream and city — to be supplied</small><p className="placeholder-note">Placeholder — not a real testimonial.</p></div></article>
          <article className="testimonial"><div className="avatar" aria-hidden="true">👨‍👩‍👧</div><div><p className="quote">[Insert an approved parent or school counsellor testimonial here.]</p><strong>Parent / counsellor testimonial</strong><small>Name and affiliation — to be supplied</small><p className="placeholder-note">Placeholder — not a real testimonial.</p></div></article>
        </section>

        <section className="container section" id="report">
          <div className="features-layout">
            <div>
              <h2 className="section-title">What You Get</h2>
              <p className="section-lead">A personalised science career report bringing together your interests, strengths and actionable academic guidance.</p>
              <div className="feature-grid">
                <article className="feature"><span className="feature-icon">▥</span><div><h3>Skill Proficiency</h3><p>Identify strengths in key aptitude areas.</p></div></article>
                <article className="feature"><span className="feature-icon">◉</span><div><h3>Interests &amp; Inclinations</h3><p>Understand what excites and motivates you.</p></div></article>
                <article className="feature"><span className="feature-icon">♧</span><div><h3>Workstyle Insights</h3><p>Explore traits and preferred ways of working.</p></div></article>
                <article className="feature"><span className="feature-icon">☆</span><div><h3>Top-5 Career Matches</h3><p>Explore relevant science career suggestions.</p></div></article>
                <article className="feature"><span className="feature-icon">▤</span><div><h3>Stream-Aligned Pathways</h3><p>MPC, BPC or MBPC based on the subjects selected.</p></div></article>
                <article className="feature"><span className="feature-icon">▣</span><div><h3>Academic Roadmap</h3><p>Courses, entrance exams, skills and milestones.</p></div></article>
                <article className="feature"><span className="feature-icon">⌂</span><div><h3>Institution Options</h3><p>Find relevant higher-education choices.</p></div></article>
                <article className="feature"><span className="feature-icon">₹</span><div><h3>Career Economics</h3><p>Salary, investment and opportunity insights.</p></div></article>
                <article className="feature"><span className="feature-icon">◎</span><div><h3>Global Pathways</h3><p>Explore international study and career options.</p></div></article>
              </div>
            </div>
            <img className="report-img" src="/scince/S1.jpeg" alt="Three tilted MentorMe Science Assessment report previews with top career matches, academic roadmap and career economics" width={1260} height={1011} loading="lazy" />
          </div>
        </section>

        {/* <section className="container stream-box" aria-labelledby="stream-title">
          <h3 id="stream-title">Science streams, different career possibilities</h3>
          <p>Select your subject combination to see illustrative fields. The actual recommendations depend on your assessment results.</p>
          <div className="stream-tabs" role="group" aria-label="Choose a science stream">
            {(Object.keys(STREAMS) as StreamKey[]).map((key) => (
              <button key={key} type="button" className="stream-tab" aria-pressed={stream === key} onClick={() => setStream(key)}>
                {key.toUpperCase()}
              </button>
            ))}
          </div>
          <div id="stream-result" className="stream-result" aria-live="polite">
            <strong>{STREAMS[stream].title}</strong>{STREAMS[stream].text}
          </div>
        </section> */}

        <section className="container section">
          <h2 className="section-title">Perfect For</h2>
          <div className="audience">
            <article className="audience-card"><span className="audience-icon">🎓</span><div><h3>School Students</h3><p>Especially Classes 11–12 studying MPC, BPC or MBPC and exploring future careers.</p></div></article>
            <article className="audience-card"><span className="audience-icon">♙</span><div><h3>Parents</h3><p>Support your child’s science career decisions with better information.</p></div></article>
            <article className="audience-card"><span className="audience-icon">▥</span><div><h3>Schools &amp; Coaching Institutions</h3><p>Offer structured science pathway guidance to students.</p></div></article>
          </div>
        </section>

        <section className="container process">
          <div><h2 className="section-title">How It Works</h2><p className="section-lead">A clear, student-friendly process.</p></div>
          <div className="steps">
            <div className="step"><span className="step-num">1</span><span className="step-icon">▤</span><h3>Understand</h3><p>Select your science stream and share your goals.</p></div>
            <div className="step"><span className="step-num">2</span><span className="step-icon">▣</span><h3>Assess</h3><p>Complete the science-focused career assessment.</p></div>
            <div className="step"><span className="step-num">3</span><span className="step-icon">▥</span><h3>Interpret</h3><p>Review your personalised insights and career matches.</p></div>
            <div className="step"><span className="step-num">4</span><span className="step-icon">◎</span><h3>Plan</h3><p>Use recommendations to choose your next academic steps.</p></div>
          </div>
        </section>

        <section className="container cta" id="contact">
          <div><h2>Ready to discover your science career path?</h2><p>Explore science pathways with MentorMe and plan your next steps confidently.</p></div>
          <div className="cta-buttons">
            <a className="btn btn-outline-light" href="https://wa.me/918188824440?text=I%20have%20a%20question%20about%20MentorMe%20Science%20Assessment" target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp</a>
            <a className="btn btn-primary" href="/MentorMe_Science_Career_Intelligence_v2_Enhanced_Report.html">Take Assessment Now →</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-top">
            <Link className="brand" href="/">
              <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe logo" />
              <span>
                <span className="brand-name">MentorMe</span>
                <span className="brand-line">Turning Passions into Professions</span>
              </span>
            </Link>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/">Home</Link>
              <Link href="/products">Product</Link>
            </nav>
          </div>
          <div className="footer-contact">
            <a href="https://www.mentormeright.com" target="_blank" rel="noopener noreferrer">www.mentormeright.com</a>
            <a href="tel:+918188824440">+91 81888 24440</a>
            <a href="mailto:info@mentormeright.com">info@mentormeright.com</a>
          </div>
          <p className="dev-note">Developer note: replace testimonial placeholders and update production purchase/report links when confirmed. Sample report illustrations are representative, not actual assessment results. Verify product availability before publishing.</p>
        </div>
      </footer>
    </div>
  );
}

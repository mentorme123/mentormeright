"use client";

import Link from "next/link";
import { useState } from "react";

type AudienceFilter = "all" | "school" | "college";

const PRODUCTS_CSS = `
.products-page{--navy:#142c40;--navy2:#0e2338;--ink:#142b42;--orange:#df641b;--orange2:#f18b3c;--paper:#fcfaf8;--cream:#f7f1eb;--blue:#edf3f8;--line:#e7e7e5;--muted:#566574;--radius:22px;margin:0;min-height:100vh;background:var(--paper);font-family:Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:var(--ink);line-height:1.5;scroll-behavior:smooth}
.products-page *,.products-page *::before,.products-page *::after{box-sizing:border-box}
.products-page a{color:inherit;text-decoration:none}
.products-page button{font:inherit;cursor:pointer}
.products-page .wrap{width:min(1160px,calc(100% - 44px));margin:auto}
.products-page .site-header{background:var(--navy2);color:white;position:sticky;top:0;z-index:20;box-shadow:0 3px 18px #00000012}
.products-page .nav{min-height:76px;display:flex;align-items:center;gap:28px;justify-content:flex-start}
.products-page .brand{display:flex;align-items:center;gap:11px;min-width:0;margin-right:0;flex-shrink:0}
.products-page .brand img{width:90px;height:auto;object-fit:contain}
.products-page .brand-name{font-weight:800;font-size:25px;letter-spacing:-1px;line-height:1}
.products-page .tagline{font-size:10px;white-space:nowrap}
.products-page .navlinks{display:flex;align-items:center;gap:22px;font-size:13px;font-weight:600;margin-left:auto}
.products-page .navlinks a:hover,.products-page .footer a:hover,.products-page .navlinks a[aria-current="page"]{color:#ffc19b}
.products-page .nav-dd{position:relative}
.products-page .nav-dd-trigger{background:transparent;border:0;color:white;font:inherit;font-weight:600;padding:0;display:flex;align-items:center;gap:4px}
.products-page .nav-dd-trigger:hover{color:#ffc19b}
.products-page .nav-dd-menu{display:none;position:absolute;top:calc(100% + 16px);left:0;width:320px;max-height:70vh;overflow:auto;background:#fff;color:#1e3a52;border:1px solid #e5e7eb;border-radius:16px;box-shadow:0 18px 40px #00000018;padding:10px;z-index:40}
.products-page .nav-dd-menu.open{display:block}
.products-page .dd-group-title{padding:8px 10px;font-size:13px;font-weight:800;color:#142c40}
.products-page .dd-link{display:block;padding:8px 10px;border-radius:10px;font-size:13px;font-weight:500;color:#4b5f71}
.products-page .dd-link:hover{background:#f4f8fb;color:#17577a}
.products-page .dd-sub{padding:2px 0 6px 6px}
.products-page .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:13px 20px;border-radius:12px;font-weight:750;border:1px solid transparent;text-align:center;transition:transform .2s,filter .2s}
.products-page .btn:hover{transform:translateY(-2px);filter:brightness(1.04)}
.products-page .btn-primary{background:var(--orange);color:white}
.products-page .btn-outline{border-color:var(--navy);color:var(--navy);background:#ffffffd9}
.products-page .btn-dark{background:var(--navy);color:white}
.products-page .btn-light{border-color:#e7eff5;color:white;background:transparent}
.products-page .menu-toggle{display:none;background:transparent;color:white;border:0;font-size:28px}
.products-page .eyebrow{font-size:12px;font-weight:850;letter-spacing:1.25px;text-transform:uppercase;color:var(--navy)}
.products-page .eyebrow:after{content:'';display:block;width:47px;height:3px;background:var(--orange);margin-top:9px}
.products-page .accent{color:var(--orange)}
.products-page .hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
.products-page .section{padding:40px 0}
.products-page .kicker{font-size:12px;color:var(--orange);font-weight:850;letter-spacing:.4px}
.products-page .checks{padding:0;list-style:none;margin:22px 0}
.products-page .checks li{display:flex;gap:11px;margin:10px 0;font-size:14px}
.products-page .checks li:before{content:'✓';flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--orange);color:white;font-size:12px;font-weight:bold}
.products-page .section-title{font-size:29px;line-height:1.15;letter-spacing:-.8px;margin:10px 0 0;font-weight:800}
.products-page .text-link{font-weight:750;color:var(--orange)}
.products-page .cta{margin:20px auto 30px;background:linear-gradient(105deg,#203a50,#142d40);color:white;border-radius:20px;padding:27px 35px;display:flex;align-items:center;justify-content:space-between;gap:20px}
.products-page .cta h2{font-size:24px;line-height:1.2;margin:0 0 5px;font-weight:800}
.products-page .cta p{margin:0;color:#dce4e9}
.products-page .cta-actions{display:flex;gap:12px;flex-wrap:wrap}
.products-page .footer{background:var(--navy2);color:white;padding:30px 0}
.products-page .footer-inner{display:flex;align-items:center;justify-content:space-between;gap:25px;flex-wrap:wrap}
.products-page .footer-links{display:flex;gap:18px;flex-wrap:wrap;font-size:13px}
.products-page .footer-contact{border-top:1px solid #ffffff30;margin-top:22px;padding-top:15px;display:flex;gap:32px;flex-wrap:wrap;font-size:13px}
.products-page .note{font-size:11px;color:#a6b4c0;margin-top:16px}

/* Product page sections */
.products-page .product-hero{background:linear-gradient(115deg,#f8f6f4,#edf2f7);padding:55px 0 52px;overflow:hidden}
.products-page .product-hero-inner{display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:center}
.products-page .product-hero h1{font-size:clamp(36px,4.4vw,58px);letter-spacing:-1.8px;line-height:1.1;margin:18px 0;font-weight:800}
.products-page .product-hero p{max-width:610px;font-size:17px;color:var(--muted)}
.products-page .hero-art{min-height:275px;position:relative;border-radius:28px;background:linear-gradient(135deg,#dfe9f0,#f9eee4);overflow:hidden;display:grid;place-items:center}
.products-page .hero-art:before{content:'';position:absolute;width:320px;height:320px;border-radius:50%;background:#ffffff75;right:-75px;top:-100px}
.products-page .hero-art .big-icon{font-size:112px;filter:saturate(.65);z-index:1}
.products-page .art-pill{position:absolute;z-index:2;background:#ffffffea;border:1px solid #ffffff;padding:10px 16px;border-radius:14px;box-shadow:0 9px 24px #152e4018;font-size:13px;font-weight:700}
.products-page .art-pill.one{top:35px;left:20px}
.products-page .art-pill.two{bottom:32px;right:18px}
.products-page .art-pill.three{bottom:33px;left:20px}
.products-page .section-head{display:flex;justify-content:space-between;gap:20px;align-items:end;margin-bottom:23px}
.products-page .section-head p{max-width:500px;color:var(--muted);margin:0}
.products-page .product-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
.products-page .product-card{background:#f7f2ee;border:1px solid #ebe7e3;border-radius:22px;padding:28px;display:flex;flex-direction:column;min-height:330px;position:relative;overflow:hidden}
.products-page .product-card.blue{background:#eef3f8;border-color:#e3eaf0}
.products-page .product-card.green{background:#edf4f1;border-color:#e0ebe6}
.products-page .product-card.lilac{background:#f2f0f7;border-color:#e9e5f1}
.products-page .product-top{display:flex;align-items:center;gap:15px;margin-bottom:12px}
.products-page .product-icon{width:64px;height:64px;flex:none;display:grid;place-items:center;background:#ffffffa8;border-radius:19px;font-size:32px}
.products-page .product-card h3{font-size:24px;letter-spacing:-.65px;line-height:1.2;margin:0;font-weight:800}
.products-page .product-card p{font-size:14px;color:#45586a;margin:10px 0 8px;max-width:490px}
.products-page .product-card .checks{margin:8px 0 20px}
.products-page .product-card .checks li{font-size:13px;margin:7px 0}
.products-page .product-card .actions{margin-top:auto;display:flex;gap:10px;flex-wrap:wrap}
.products-page .product-card .btn{padding:11px 17px;font-size:14px}
.products-page .product-card .availability{font-size:11px;letter-spacing:.5px;font-weight:800;color:#617080;text-transform:uppercase;margin-bottom:5px}
.products-page .compact-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px}
.products-page .compact-card{background:#f2f3f5;border:1px solid #e6e8ec;border-radius:20px;padding:23px;display:flex;gap:18px;align-items:flex-start}
.products-page .compact-card h3{margin:0 0 6px;font-size:20px;font-weight:800}
.products-page .compact-card p{font-size:14px;color:var(--muted);margin:0 0 12px}
.products-page .compact-card .product-icon{width:52px;height:52px;font-size:26px}
.products-page .benefits{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}
.products-page .benefit{background:#f5f4f2;padding:22px;border-radius:18px;text-align:center}
.products-page .benefit span{font-size:28px}
.products-page .benefit strong{display:block;margin:8px 0 4px}
.products-page .benefit small{color:var(--muted)}
.products-page .filter-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px}
.products-page .filter-chip{border:1px solid #d7dfe6;background:white;color:var(--navy);padding:9px 17px;border-radius:999px;font-size:13px;font-weight:750}
.products-page .filter-chip[aria-pressed="true"]{background:var(--navy);color:white;border-color:var(--navy)}
.products-page .product-card[hidden],.products-page .compact-card[hidden]{display:none}
.products-page .muted-note{font-size:12px;color:var(--muted);margin:12px 0 0}

@media(max-width:850px){
  .products-page .nav-dd{width:100%}
  .products-page .nav-dd-trigger{width:100%;justify-content:space-between}
  .products-page .nav-dd-menu{position:static;width:100%;max-height:none;box-shadow:none;border:0;border-left:2px solid #ffffff33;border-radius:0;background:transparent;padding:4px 0 4px 10px}
  .products-page .dd-group-title{color:#fff}
  .products-page .dd-link{color:#d8e6f0}
  .products-page .dd-link:hover{background:#ffffff12;color:#ffc19b}
  .products-page .menu-toggle{display:block}
  .products-page .navlinks{display:none;position:absolute;top:76px;left:0;right:0;background:var(--navy2);padding:20px 25px;flex-direction:column;align-items:flex-start}
  .products-page .navlinks.open{display:flex}
  .products-page .cta{flex-direction:column;align-items:flex-start}
  .products-page .product-hero-inner{grid-template-columns:1fr}
  .products-page .hero-art{min-height:230px}
  .products-page .product-grid,.products-page .compact-grid{grid-template-columns:1fr}
  .products-page .benefits{grid-template-columns:repeat(2,1fr)}
  .products-page .section-head{display:block}
}
@media(max-width:500px){
  .products-page .wrap{width:min(100% - 28px,1160px)}
  .products-page .hero-actions .btn{width:100%}
  .products-page .cta{padding:25px}
  .products-page .cta-actions .btn{width:100%}
  .products-page .product-card{padding:22px}
  .products-page .product-card h3{font-size:21px}
  .products-page .benefits{grid-template-columns:1fr 1fr}
  .products-page .hero-art .big-icon{font-size:85px}
  .products-page .art-pill{font-size:11px}
}
`;

export default function ProductsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("all");
  const [aiOpen, setAiOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [roadmapsOpen, setRoadmapsOpen] = useState(false);

  const closeMenu = () => { setMenuOpen(false); setAiOpen(false); setSkillsOpen(false); setRoadmapsOpen(false); };
  const isVisible = (audiences: Array<"school" | "college">) =>
    audienceFilter === "all" || audiences.includes(audienceFilter);

  return (
    <div className="products-page">
      <style dangerouslySetInnerHTML={{ __html: PRODUCTS_CSS }} />

      <header className="site-header">
        <div className="wrap nav">
          <Link className="brand" href="/" onClick={closeMenu}>
            <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe white logo" />
            <span>
              <span className="brand-name">MentorMe</span>
              <br />
              <span className="tagline">Turning Passions into Professions</span>
            </span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-controls="navlinks"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
          <nav className={`navlinks${menuOpen ? " open" : ""}`} id="navlinks">
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/about" onClick={closeMenu}>About Us</Link>
            <Link href="/products" aria-current="page" onClick={closeMenu}>Product</Link>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={aiOpen} onClick={() => { setAiOpen(v=>!v); setSkillsOpen(false); setRoadmapsOpen(false); }}>
                AI Learning Hub <span aria-hidden="true">▾</span>
              </button>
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
              <button type="button" className="nav-dd-trigger" aria-expanded={skillsOpen} onClick={() => { setSkillsOpen(v=>!v); setAiOpen(false); setRoadmapsOpen(false); }}>
                21st Century Skills Hub <span aria-hidden="true">▾</span>
              </button>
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
                <div className="dd-sub">
                  <Link href="/programs/entrepreneurship" className="dd-link" onClick={closeMenu}>Free Entrepreneurship Material</Link>
                </div>
              </div>
            </div>

            <div className="nav-dd">
              <button type="button" className="nav-dd-trigger" aria-expanded={roadmapsOpen} onClick={() => { setRoadmapsOpen(v=>!v); setAiOpen(false); setSkillsOpen(false); }}>
                Career Roadmaps <span aria-hidden="true">▾</span>
              </button>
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
            <Link href="/login" onClick={closeMenu} style={{marginLeft:6,fontWeight:700}}>Login / Register</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="product-hero">
          <div className="wrap product-hero-inner">
            <div>
              <div className="eyebrow">Our products</div>
              <h1>
                A complete career
                <br />
                intelligence suite
                <br />
                <span className="accent">for every learning stage.</span>
              </h1>
              <p>
                Explore, assess and plan with MentorMe’s career intelligence tools — designed for school students,
                undergraduates and institutions.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#product-list">
                  Explore Products →
                </a>
                <a
                  className="btn btn-outline"
                  href="https://wa.me/918188824440?text=I%20would%20like%20help%20choosing%20a%20MentorMe%20assessment."
                >
                  Help Me Choose
                </a>
              </div>
            </div>
            <div className="hero-art" role="img" aria-label="Illustration of a student exploring careers">
              <span className="big-icon">🎓</span>
              <span className="art-pill one">🔬 Science &amp; Technology</span>
              <span className="art-pill two">💼 Business &amp; Finance</span>
              <span className="art-pill three">🧭 Explore your path</span>
            </div>
          </div>
        </section>

        <section className="wrap section" id="product-list">
          <div className="section-head">
            <div>
              <div className="kicker">FIND YOUR FIT</div>
              <h2 className="section-title">Explore our products</h2>
            </div>
            <p>
              Choose a product that matches your current stage. Institutional programs can be discussed with our team.
            </p>
          </div>

          <div className="filter-row" role="group" aria-label="Filter products by audience">
            <button
              className="filter-chip"
              type="button"
              aria-pressed={audienceFilter === "all"}
              onClick={() => setAudienceFilter("all")}
            >
              All Products
            </button>
            <button
              className="filter-chip"
              type="button"
              aria-pressed={audienceFilter === "school"}
              onClick={() => setAudienceFilter("school")}
            >
              School Students
            </button>
            <button
              className="filter-chip"
              type="button"
              aria-pressed={audienceFilter === "college"}
              onClick={() => setAudienceFilter("college")}
            >
              College Students
            </button>
          </div>

          <div className="product-grid">
            <article
              className="product-card"
              id="career-assessment"
              hidden={!isVisible(["school", "college"])}
            >
              <div className="product-top">
                <div className="product-icon" aria-hidden="true">
                  🎯
                </div>
                <div>
                  <h3>Career Assessment for School Students  Grades 8 – 12</h3>
                </div>
              </div>
              <p>
                Understand your skills, interests and workstyle, then explore personalised career recommendations and
                academic pathways.
              </p>
              <ul className="checks">
                <li>90 questions · approximately 60 minutes</li>
                <li>Top-five career matches and academic roadmap</li>
                <li>Stream guidance and institution insights</li>
              </ul>
              <div className="actions">
                <Link
                  className="btn btn-primary"
                  href="/career-assessment-k12"
                >
                  Enquire / Start →
                </Link>
              </div>
            </article>

            <article
              className="product-card blue"
              id="commerce-management"
              hidden={!isVisible(["college"])}
            >
              <div className="product-top">
                <div className="product-icon" aria-hidden="true">
                  💼
                </div>
                <div>
                  <h3>Commerce &amp; Management Assessment</h3>
                </div>
              </div>
              <p>
                Specialised career intelligence for undergraduate and postgraduate Commerce and Management students.
              </p>
              <ul className="checks">
                <li>45 career pathways across finance, marketing, HR and more</li>
                <li>Aptitude, RIASEC interests and workstyle</li>
                <li>Career-fit insights and development roadmap</li>
              </ul>
              <div className="actions">
                <Link className="btn btn-primary" href="/career-assessment">
                  Enquire / Start →
                </Link>
              </div>

            </article>

            <article
              className="product-card green"
              id="science-assessment"
              hidden={!isVisible(["school"])}
            >
              <div className="product-top">
                <div className="product-icon" aria-hidden="true">
                  🔬
                </div>
                <div>
                  <div className="availability">Check availability</div>
                  <h3>Science Assessment (MPC / BPC / MBPC)</h3>
                </div>
              </div>
              <p>Stream-aware career exploration for students studying mathematics, biology or both.</p>
              <ul className="checks">
                <li>Career options aligned to selected science subjects</li>
                <li>Interest and aptitude insights</li>
                <li>Relevant higher-education pathways</li>
              </ul>
              <div className="actions">
                <Link className="btn btn-primary" href="/science-assessment">
                  Enquire / Start →
                </Link>
              </div>

            </article>

            <article
              className="product-card lilac"
              id="placement-assessment"
              hidden={!isVisible(["college"])}
            >
              <div className="product-top">
                <div className="product-icon" aria-hidden="true">
                  💻
                </div>
                <div>
                  <div className="availability">Institutional access</div>
                  <h3>Placement Assessment (Colleges)</h3>
                </div>
              </div>
              <p>
                A foundation-level assessment to help institutions and students identify readiness gaps before campus
                recruitment.
              </p>
              <ul className="checks">
                <li>Aptitude and reasoning readiness</li>
                <li>Identify improvement areas</li>
                <li>Designed for institutional placement programs</li>
              </ul>
              <div className="actions">
                <Link className="btn btn-primary" href="/placement-assessment">
                  Request College Access →
                </Link>
              </div>

            </article>
          </div>

          <div className="compact-grid">
            <article
              className="compact-card"
              id="careerai-lens"
              hidden={!isVisible(["school", "college"])}
            >
              <div className="product-icon" aria-hidden="true">
                🧭
              </div>
              <div>
                <h3>
                  CareerAI Lens <span style={{ fontSize: "13px", color: "#5a6977" }}>(Free)</span>
                </h3>
                <p>Explore careers through the lens of AI impact, emerging skills and future opportunities.</p>
                <a
                  className="text-link"
                  href="https://wa.me/918188824440?text=Please%20share%20the%20CareerAI%20Lens%20link."
                >
                  Explore CareerAI Lens →
                </a>
              </div>
            </article>

            <article
              className="compact-card"
              id="career-simulator"
              hidden={!isVisible(["school", "college"])}
            >
              <div className="product-icon" aria-hidden="true">
                🗺️
              </div>
              <div>
                <h3>
                  Career Simulator <span style={{ fontSize: "13px", color: "#5a6977" }}>(Paid)</span>
                </h3>
                <p>
                  Explore realistic career scenarios and understand the work, skills and choices involved in different
                  roles.
                </p>
                <a
                  className="text-link"
                  href="https://wa.me/918188824440?text=Please%20share%20access%20and%20pricing%20for%20Career%20Simulator."
                >
                  Explore Career Simulator →
                </a>
              </div>
            </article>
          </div>

          <p className="muted-note">
            Note: Science Assessment availability and institutional access should be verified with MentorMe.
          </p>
        </section>

        <section className="wrap section">
          <div className="kicker">BENEFITS ACROSS STAGES</div>
          <h2 className="section-title" style={{ marginBottom: "20px" }}>
            One platform. Different journeys.
          </h2>
          <div className="benefits">
            <div className="benefit">
              <span>🎓</span>
              <strong>For Students</strong>
              <small>Explore strengths and make informed career choices.</small>
            </div>
            <div className="benefit">
              <span>🏫</span>
              <strong>For Schools</strong>
              <small>Support stream selection and career guidance.</small>
            </div>
            <div className="benefit">
              <span>💼</span>
              <strong>For Colleges</strong>
              <small>Build employability and placement readiness.</small>
            </div>
            <div className="benefit">
              <span>📊</span>
              <strong>For Institutions</strong>
              <small>Offer structured career intelligence at scale.</small>
            </div>
          </div>
        </section>

        <section className="wrap cta" id="contact">
          <div>
            <h2>
              Help your students make
              <br />
              smarter career decisions.
            </h2>
            <p>Talk to us about the right assessment or an institutional pilot.</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-light" href="https://wa.me/918188824440" target="_blank" rel="noopener">
              Talk to us on WhatsApp
            </a>
            <a
              className="btn btn-primary"
              href="https://wa.me/918188824440?text=I%20would%20like%20to%20request%20a%20demo%20of%20MentorMe%20products."
            >
              Request a Demo →
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-inner">
            <Link className="brand" href="/">
              <img src="/new-home-page-logo/logo%20(1).png" alt="MentorMe logo" />
              <span>
                <span className="brand-name">MentorMe</span>
                <br />
                <span className="tagline">Turning Passions into Professions</span>
              </span>
            </Link>
            <div className="footer-links">
              <Link href="/#school">School Students</Link>
              <Link href="/#college">College Students</Link>
              <Link href="/products">Products</Link>
              <Link href="/about">About Us</Link>
              <Link href="/#contact">Contact</Link>
            </div>
          </div>
          <div className="footer-contact">
            <a href="https://www.mentormeright.com/">www.mentormeright.com</a>
            <a href="tel:+918188824440">+91 81888 24440</a>
            <a href="mailto:info@mentormeright.com">info@mentormeright.com</a>
          </div>
          <div className="note">
            Product details and availability should be confirmed before publication. All product action links currently
            open WhatsApp enquiries until your exact production URLs are supplied.
          </div>
        </div>
      </footer>
    </div>
  );
}

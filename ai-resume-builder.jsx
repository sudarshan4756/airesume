import { useState, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;500;600;700&display=swap');`;

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0a0a0f; color: #e8e4d9; font-family: 'Syne', sans-serif; min-height: 100vh; }

  :root {
    --gold: #c9a84c;
    --gold-light: #e8c97a;
    --gold-dim: #7a6530;
    --cream: #e8e4d9;
    --cream-dim: #9a9485;
    --bg: #0a0a0f;
    --bg-card: #111118;
    --bg-panel: #16161f;
    --border: rgba(201,168,76,0.15);
    --border-active: rgba(201,168,76,0.45);
    --red: #c94c4c;
    --green: #4caa77;
    --blue: #4c7ac9;
  }

  .app { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem 4rem; }

  .header { text-align: center; padding: 3rem 0 2.5rem; }
  .header-eyebrow { font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.25em; color: var(--gold); text-transform: uppercase; margin-bottom: 1rem; }
  .header h1 { font-family: 'DM Serif Display', serif; font-size: clamp(2.2rem, 5vw, 3.6rem); line-height: 1.1; color: var(--cream); margin-bottom: 0.75rem; }
  .header h1 em { color: var(--gold); font-style: italic; }
  .header p { color: var(--cream-dim); font-size: 1rem; max-width: 520px; margin: 0 auto; line-height: 1.7; }

  .tabs { display: flex; gap: 2px; background: var(--bg-card); border: 0.5px solid var(--border); border-radius: 12px; padding: 4px; margin-bottom: 2rem; }
  .tab { flex: 1; padding: 0.7rem; text-align: center; font-size: 13px; font-weight: 500; letter-spacing: 0.04em; border-radius: 9px; cursor: pointer; transition: all 0.2s; color: var(--cream-dim); background: none; border: none; font-family: 'Syne', sans-serif; }
  .tab:hover { color: var(--cream); }
  .tab.active { background: var(--bg-panel); color: var(--gold); border: 0.5px solid var(--border-active); }

  .card { background: var(--bg-card); border: 0.5px solid var(--border); border-radius: 16px; padding: 1.75rem; margin-bottom: 1.5rem; }
  .card-title { font-family: 'DM Serif Display', serif; font-size: 1.15rem; color: var(--cream); margin-bottom: 1.25rem; display: flex; align-items: center; gap: 10px; }
  .card-title-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }

  .field-label { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold-dim); margin-bottom: 0.4rem; font-family: 'DM Mono', monospace; }
  .field-group { margin-bottom: 1.25rem; }

  input[type=text], input[type=email], input[type=url], textarea, select {
    width: 100%; background: var(--bg-panel); border: 0.5px solid var(--border); border-radius: 8px;
    color: var(--cream); font-family: 'Syne', sans-serif; font-size: 14px; padding: 0.65rem 0.9rem;
    outline: none; transition: border-color 0.2s; resize: vertical;
  }
  input:focus, textarea:focus, select:focus { border-color: var(--border-active); }
  input::placeholder, textarea::placeholder { color: var(--cream-dim); opacity: 0.5; }
  select option { background: var(--bg-panel); }

  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }

  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 0.7rem 1.5rem; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: 'Syne', sans-serif; border: none; }
  .btn-gold { background: var(--gold); color: #0a0a0f; }
  .btn-gold:hover { background: var(--gold-light); transform: translateY(-1px); }
  .btn-outline { background: transparent; border: 0.5px solid var(--border-active); color: var(--gold); }
  .btn-outline:hover { background: rgba(201,168,76,0.07); }
  .btn-ghost { background: transparent; border: 0.5px solid var(--border); color: var(--cream-dim); }
  .btn-ghost:hover { color: var(--cream); border-color: var(--border-active); }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }

  .btn-row { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 1.5rem; }

  .exp-item { border: 0.5px solid var(--border); border-radius: 10px; padding: 1.25rem; margin-bottom: 0.9rem; position: relative; }
  .exp-remove { position: absolute; top: 0.75rem; right: 0.75rem; background: none; border: none; color: var(--cream-dim); cursor: pointer; font-size: 18px; line-height: 1; padding: 2px 6px; border-radius: 4px; transition: color 0.2s; }
  .exp-remove:hover { color: var(--red); }
  .add-btn { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--gold-dim); cursor: pointer; padding: 0.5rem; background: none; border: 0.5px dashed var(--border); border-radius: 8px; width: 100%; justify-content: center; transition: all 0.2s; font-family: 'Syne', sans-serif; }
  .add-btn:hover { color: var(--gold); border-color: var(--border-active); }

  .checker-drop { border: 1.5px dashed var(--border); border-radius: 12px; padding: 3rem 2rem; text-align: center; cursor: pointer; transition: all 0.2s; }
  .checker-drop:hover, .checker-drop.dragover { border-color: var(--border-active); background: rgba(201,168,76,0.03); }
  .checker-drop-icon { font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.4; }
  .checker-drop p { color: var(--cream-dim); font-size: 14px; }
  .checker-drop span { color: var(--gold); }

  .score-ring { position: relative; display: flex; align-items: center; justify-content: center; }
  .score-num { position: absolute; font-family: 'DM Serif Display', serif; font-size: 2rem; color: var(--cream); }
  .score-label { font-size: 11px; color: var(--cream-dim); margin-top: 0.5rem; text-align: center; font-family: 'DM Mono', monospace; letter-spacing: 0.1em; }

  .scores-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; margin: 1.5rem 0; }
  .score-card { background: var(--bg-panel); border: 0.5px solid var(--border); border-radius: 10px; padding: 1rem; text-align: center; }
  .score-card-val { font-family: 'DM Serif Display', serif; font-size: 1.6rem; margin-bottom: 4px; }
  .score-card-label { font-size: 11px; color: var(--cream-dim); font-family: 'DM Mono', monospace; letter-spacing: 0.07em; }

  .issue-list { display: flex; flex-direction: column; gap: 0.7rem; }
  .issue { display: flex; gap: 12px; padding: 0.85rem 1rem; border-radius: 8px; font-size: 13px; line-height: 1.6; align-items: flex-start; }
  .issue-error { background: rgba(201,76,76,0.08); border: 0.5px solid rgba(201,76,76,0.25); }
  .issue-warn { background: rgba(201,168,76,0.07); border: 0.5px solid rgba(201,168,76,0.2); }
  .issue-good { background: rgba(76,170,119,0.07); border: 0.5px solid rgba(76,170,119,0.2); }
  .issue-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
  .dot-error { background: var(--red); }
  .dot-warn { background: var(--gold); }
  .dot-good { background: var(--green); }

  .corrected-section { background: var(--bg-panel); border: 0.5px solid var(--border); border-radius: 10px; padding: 1.25rem; margin-bottom: 1rem; }
  .corrected-section h4 { font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold-dim); font-family: 'DM Mono', monospace; margin-bottom: 0.6rem; }
  .corrected-section p { font-size: 13px; line-height: 1.7; color: var(--cream); }

  .loading-bar { height: 2px; background: var(--border); border-radius: 2px; overflow: hidden; margin: 1.5rem 0; }
  .loading-bar-inner { height: 100%; background: linear-gradient(90deg, var(--gold-dim), var(--gold)); border-radius: 2px; animation: loadpulse 1.5s ease-in-out infinite; }
  @keyframes loadpulse { 0%,100%{width:20%;margin-left:0} 50%{width:60%;margin-left:20%} }

  .status-msg { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--cream-dim); padding: 0.75rem 0; }
  .spin { display: inline-block; width: 14px; height: 14px; border: 2px solid var(--gold-dim); border-top-color: var(--gold); border-radius: 50%; animation: spin 0.7s linear infinite; flex-shrink: 0; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .preview-page { background: #fff; color: #1a1a1a; border-radius: 10px; padding: 2.5rem; font-family: 'Syne', sans-serif; line-height: 1.6; max-width: 700px; margin: 0 auto; font-size: 13px; }
  .preview-page h1 { font-size: 1.6rem; margin-bottom: 2px; color: #1a1a1a; }
  .preview-page .meta { color: #666; font-size: 12px; margin-bottom: 1.2rem; }
  .preview-page .section-head { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #c9a84c; border-bottom: 1px solid #f0e8d0; padding-bottom: 4px; margin: 1.2rem 0 0.7rem; }
  .preview-page .exp-title { font-weight: 600; font-size: 13px; }
  .preview-page .exp-sub { color: #888; font-size: 12px; margin-bottom: 4px; }
  .preview-page ul { padding-left: 1.2rem; }
  .preview-page ul li { margin-bottom: 3px; }
  .preview-page .skills-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
  .preview-page .skill-tag { background: #f5f0e8; color: #7a6530; padding: 3px 10px; border-radius: 4px; font-size: 12px; }

  .section-divider { display: flex; align-items: center; gap: 1rem; margin: 0.5rem 0 1.5rem; }
  .section-divider span { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold-dim); white-space: nowrap; font-family: 'DM Mono', monospace; }
  .section-divider::before, .section-divider::after { content: ''; flex: 1; height: 0.5px; background: var(--border); }

  .textarea-with-ai { position: relative; }
  .ai-hint { position: absolute; bottom: 8px; right: 8px; font-size: 11px; color: var(--gold-dim); font-family: 'DM Mono', monospace; pointer-events: none; }

  @media (max-width: 600px) {
    .two-col, .three-col { grid-template-columns: 1fr; }
    .scores-grid { grid-template-columns: 1fr 1fr; }
    .header h1 { font-size: 2rem; }
  }
`;

const TEMPLATES = {
  software: {
    name: "Software Engineer",
    summary: "Results-driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean architecture, performance optimization, and mentoring junior developers.",
    skills: "React, Node.js, TypeScript, Python, PostgreSQL, Docker, AWS, GraphQL",
    experience: [{ company: "TechCorp Inc.", title: "Senior Software Engineer", dates: "Jan 2021 – Present", bullets: "Led migration of monolithic app to microservices, reducing deployment time by 60%.\nBuilt real-time dashboard serving 500K daily active users using React and WebSockets.\nMentored team of 4 junior engineers through code reviews and pair programming." },
      { company: "StartupXYZ", title: "Software Engineer", dates: "Mar 2019 – Dec 2020", bullets: "Developed REST APIs in Node.js handling 2M+ requests/day.\nImplemented CI/CD pipeline with GitHub Actions, cutting release cycles from 2 weeks to 2 days." }],
    education: [{ school: "State University", degree: "B.S. Computer Science", dates: "2015–2019", details: "GPA 3.8, Dean's List" }]
  },
  marketing: {
    name: "Marketing Manager",
    summary: "Creative and data-driven marketing manager with 7 years leading B2B and B2C campaigns. Skilled at brand storytelling, performance marketing, and cross-functional collaboration.",
    skills: "Google Ads, Meta Ads, HubSpot, Salesforce, SEO/SEM, Content Strategy, A/B Testing",
    experience: [{ company: "BrandCo", title: "Marketing Manager", dates: "Feb 2020 – Present", bullets: "Grew organic traffic by 180% in 18 months through SEO content strategy.\nManaged $2M annual ad budget across Google, Meta, and LinkedIn with 4.2x ROAS.\nLed rebranding initiative resulting in 35% increase in brand awareness scores." }],
    education: [{ school: "Business University", degree: "B.A. Marketing", dates: "2013–2017", details: "" }]
  }
};

const emptyExp = () => ({ company: "", title: "", dates: "", bullets: "" });
const emptyEdu = () => ({ school: "", degree: "", dates: "", details: "" });

export default function App() {
  const [tab, setTab] = useState("builder");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");

  // Builder state
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", location: "", linkedin: "", website: "",
    title: "", summary: "", skills: "",
    experience: [emptyExp()], education: [emptyEdu()]
  });

  // Checker state
  const [checkText, setCheckText] = useState("");
  const [checkResult, setCheckResult] = useState(null);
  const [corrected, setCorrected] = useState(null);
  const [dragover, setDragover] = useState(false);

  // AI enhance state
  const [enhanced, setEnhanced] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setExpField = (i, k, v) => setForm(f => {
    const exp = [...f.experience]; exp[i] = { ...exp[i], [k]: v }; return { ...f, experience: exp };
  });
  const setEduField = (i, k, v) => setForm(f => {
    const edu = [...f.education]; edu[i] = { ...edu[i], [k]: v }; return { ...f, education: edu };
  });
  const addExp = () => setForm(f => ({ ...f, experience: [...f.experience, emptyExp()] }));
  const removeExp = i => setForm(f => ({ ...f, experience: f.experience.filter((_, j) => j !== i) }));
  const addEdu = () => setForm(f => ({ ...f, education: [...f.education, emptyEdu()] }));
  const removeEdu = i => setForm(f => ({ ...f, education: f.education.filter((_, j) => j !== i) }));

  const loadTemplate = (key) => {
    const t = TEMPLATES[key];
    setForm(f => ({
      ...f, summary: t.summary, skills: t.skills,
      experience: t.experience, education: t.education,
      title: t.name
    }));
  };

  const resumeToText = () => {
    const expStr = form.experience.map(e =>
      `${e.title} at ${e.company} (${e.dates})\n${e.bullets}`).join("\n\n");
    const eduStr = form.education.map(e =>
      `${e.degree} — ${e.school} (${e.dates}) ${e.details}`).join("\n");
    return `${form.fullName}\n${form.title}\n${form.email} | ${form.phone} | ${form.location}\n\nSUMMARY\n${form.summary}\n\nSKILLS\n${form.skills}\n\nEXPERIENCE\n${expStr}\n\nEDUCATION\n${eduStr}`;
  };

  const callAI = async (prompt, sys) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: sys || "You are an expert resume coach and career advisor.",
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await res.json();
    return data.content?.map(b => b.text || "").join("") || "";
  };

  const enhanceSummary = async () => {
    if (!form.summary) return;
    setLoading(true); setLoadingMsg("Enhancing your summary…");
    try {
      const result = await callAI(
        `Rewrite this professional summary to be more impactful, quantified where possible, and ATS-optimized. Return only the improved summary text, no preamble:\n\n${form.summary}`,
        "You are an expert resume writer. Return only the improved text, nothing else."
      );
      setField("summary", result.trim());
    } finally { setLoading(false); }
  };

  const enhanceBullets = async (i) => {
    const exp = form.experience[i];
    if (!exp.bullets) return;
    setLoading(true); setLoadingMsg(`Improving bullet points for ${exp.company || "this role"}…`);
    try {
      const result = await callAI(
        `Rewrite these job bullet points to use strong action verbs, include metrics where implied, and follow the STAR format. Return only the improved bullets (one per line, no dashes):\n\n${exp.bullets}`,
        "You are an expert resume writer. Return only the improved bullet points, one per line."
      );
      setExpField(i, "bullets", result.trim());
    } finally { setLoading(false); }
  };

  const checkResume = async () => {
    const text = checkText || resumeToText();
    if (!text.trim()) return;
    setLoading(true); setLoadingMsg("Analyzing your resume…");
    setCheckResult(null); setCorrected(null);
    try {
      const raw = await callAI(
        `Analyze this resume and return ONLY a JSON object (no markdown, no explanation) with this exact structure:
{
  "overallScore": <0-100>,
  "atsScore": <0-100>,
  "clarityScore": <0-100>,
  "impactScore": <0-100>,
  "formattingScore": <0-100>,
  "issues": [
    {"type": "error"|"warn"|"good", "text": "<issue description>"}
  ],
  "topStrengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "quickFixes": ["<fix 1>", "<fix 2>", "<fix 3>"]
}

Resume:
${text}`,
        "You are a professional resume analyzer. Return ONLY valid JSON, no markdown, no explanation."
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      setCheckResult(JSON.parse(clean));
    } catch (e) {
      setCheckResult({ error: true });
    } finally { setLoading(false); }
  };

  const correctResume = async () => {
    const text = checkText || resumeToText();
    setLoading(true); setLoadingMsg("Generating corrections…");
    try {
      const raw = await callAI(
        `Correct and improve this resume. Return ONLY a JSON object (no markdown) with:
{
  "summary": "<improved summary>",
  "experience": ["<improved bullet points as combined string for each role, separated by ||>"],
  "skills": "<improved skills list>",
  "overallFeedback": "<2-3 sentence overall feedback>"
}

Resume:
${text}`,
        "You are an expert resume editor. Return ONLY valid JSON, no markdown."
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      setCorrected(JSON.parse(clean));
    } catch (e) {
      setCorrected({ error: true });
    } finally { setLoading(false); }
  };

  const generateFullResume = async () => {
    setLoading(true); setLoadingMsg("Building your AI-enhanced resume…");
    try {
      const raw = await callAI(
        `Based on this resume data, generate an enhanced version. Return ONLY JSON (no markdown):
{
  "summary": "<polished professional summary>",
  "skillsGrouped": "<skills organized by category e.g. Languages: X, Y | Tools: A, B>",
  "experience": ["<enhanced bullets for each experience, joined by newlines>"],
  "tip": "<1 personalized career tip>"
}

Resume data:
${resumeToText()}`,
        "You are an expert resume writer. Return ONLY valid JSON."
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      setEnhanced(JSON.parse(clean));
      setPreviewMode(true);
    } catch (e) { } finally { setLoading(false); }
  };

  const ScoreRing = ({ value, color }) => {
    const r = 36, circ = 2 * Math.PI * r;
    const dash = (value / 100) * circ;
    const c = value >= 75 ? "#4caa77" : value >= 50 ? "#c9a84c" : "#c94c4c";
    return (
      <svg width="90" height="90">
        <circle cx="45" cy="45" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
        <circle cx="45" cy="45" r={r} fill="none" stroke={c} strokeWidth="6"
          strokeDasharray={`${dash} ${circ}`} strokeDashoffset={circ * 0.25}
          strokeLinecap="round" style={{ transition: "stroke-dasharray 0.8s ease" }} />
        <text x="45" y="50" textAnchor="middle" fontSize="18" fontWeight="600"
          fill="#e8e4d9" fontFamily="DM Serif Display, serif">{value}</text>
      </svg>
    );
  };

  const PreviewResume = () => {
    const expData = enhanced ? form.experience.map((e, i) => ({
      ...e, bullets: (enhanced.experience?.[i] || e.bullets)
    })) : form.experience;

    return (
      <div className="preview-page">
        <h1>{form.fullName || "Your Name"}</h1>
        <div className="meta">
          {[form.title, form.email, form.phone, form.location].filter(Boolean).join(" · ")}
          {form.linkedin && <> · <a href={form.linkedin} style={{ color: "#c9a84c" }}>{form.linkedin}</a></>}
        </div>

        {(form.summary || enhanced?.summary) && <>
          <div className="section-head">Professional Summary</div>
          <p>{enhanced?.summary || form.summary}</p>
        </>}

        {form.skills && <>
          <div className="section-head">Skills</div>
          <div className="skills-wrap">
            {(enhanced?.skillsGrouped || form.skills).split(/[,|]/).map((s, i) =>
              <span key={i} className="skill-tag">{s.trim()}</span>
            )}
          </div>
        </>}

        {expData.some(e => e.company) && <>
          <div className="section-head">Experience</div>
          {expData.filter(e => e.company).map((e, i) => (
            <div key={i} style={{ marginBottom: "1rem" }}>
              <div className="exp-title">{e.title}</div>
              <div className="exp-sub">{e.company}{e.dates ? ` · ${e.dates}` : ""}</div>
              <ul>{e.bullets.split("\n").filter(Boolean).map((b, j) =>
                <li key={j}>{b.replace(/^[-•·]\s*/, "")}</li>)}</ul>
            </div>
          ))}
        </>}

        {form.education.some(e => e.school) && <>
          <div className="section-head">Education</div>
          {form.education.filter(e => e.school).map((e, i) => (
            <div key={i} style={{ marginBottom: "0.6rem" }}>
              <div className="exp-title">{e.degree}</div>
              <div className="exp-sub">{e.school}{e.dates ? ` · ${e.dates}` : ""}</div>
              {e.details && <div style={{ fontSize: "12px", color: "#888" }}>{e.details}</div>}
            </div>
          ))}
        </>}

        {enhanced?.tip && <div style={{ marginTop: "1.5rem", padding: "0.75rem 1rem", background: "#fef9ed", borderLeft: "3px solid #c9a84c", fontSize: "12px", color: "#7a6530", borderRadius: "0 6px 6px 0" }}>
          💡 {enhanced.tip}
        </div>}
      </div>
    );
  };

  return (
    <>
      <style>{FONTS + css}</style>
      <div className="app">
        <div className="header">
          <div className="header-eyebrow">AI-Powered Career Tools</div>
          <h1>Your <em>Perfect Resume</em>,<br />Built by Intelligence</h1>
          <p>Build, check, and correct your resume with cutting-edge AI. Land more interviews with a resume that stands out.</p>
        </div>

        <div className="tabs">
          {[["builder", "✦ Builder"], ["checker", "◈ Checker"], ["corrector", "⟳ Corrector"]].map(([k, l]) =>
            <button key={k} className={`tab ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>{l}</button>
          )}
        </div>

        {loading && <div className="card" style={{ padding: "1rem 1.75rem" }}>
          <div className="status-msg"><div className="spin" />{loadingMsg}</div>
          <div className="loading-bar"><div className="loading-bar-inner" /></div>
        </div>}

        {/* ── BUILDER TAB ── */}
        {tab === "builder" && !previewMode && (
          <>
            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Quick Start Templates</div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                {Object.entries(TEMPLATES).map(([k, t]) =>
                  <button key={k} className="btn btn-ghost" onClick={() => loadTemplate(k)}>Use {t.name} Template</button>
                )}
              </div>
            </div>

            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Personal Information</div>
              <div className="two-col">
                <div className="field-group"><div className="field-label">Full Name</div>
                  <input type="text" value={form.fullName} onChange={e => setField("fullName", e.target.value)} placeholder="Alexandra Chen" /></div>
                <div className="field-group"><div className="field-label">Professional Title</div>
                  <input type="text" value={form.title} onChange={e => setField("title", e.target.value)} placeholder="Senior Software Engineer" /></div>
              </div>
              <div className="three-col">
                <div className="field-group"><div className="field-label">Email</div>
                  <input type="email" value={form.email} onChange={e => setField("email", e.target.value)} placeholder="alex@email.com" /></div>
                <div className="field-group"><div className="field-label">Phone</div>
                  <input type="text" value={form.phone} onChange={e => setField("phone", e.target.value)} placeholder="+1 (555) 000-0000" /></div>
                <div className="field-group"><div className="field-label">Location</div>
                  <input type="text" value={form.location} onChange={e => setField("location", e.target.value)} placeholder="San Francisco, CA" /></div>
              </div>
              <div className="two-col">
                <div className="field-group"><div className="field-label">LinkedIn URL</div>
                  <input type="url" value={form.linkedin} onChange={e => setField("linkedin", e.target.value)} placeholder="linkedin.com/in/alexchen" /></div>
                <div className="field-group"><div className="field-label">Portfolio / Website</div>
                  <input type="url" value={form.website} onChange={e => setField("website", e.target.value)} placeholder="alexchen.dev" /></div>
              </div>
            </div>

            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Professional Summary</div>
              <div className="field-group textarea-with-ai">
                <textarea rows={4} value={form.summary} onChange={e => setField("summary", e.target.value)} placeholder="Write a compelling 2-3 sentence summary of your professional background and key strengths…" />
                <div className="ai-hint">AI-enhanced</div>
              </div>
              <button className="btn btn-outline" onClick={enhanceSummary} disabled={loading || !form.summary}>✦ Enhance with AI</button>
            </div>

            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Skills</div>
              <div className="field-group">
                <textarea rows={2} value={form.skills} onChange={e => setField("skills", e.target.value)} placeholder="React, Node.js, Python, SQL, Docker, AWS, Figma… (comma separated)" />
              </div>
            </div>

            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Work Experience</div>
              {form.experience.map((exp, i) => (
                <div key={i} className="exp-item">
                  {form.experience.length > 1 && <button className="exp-remove" onClick={() => removeExp(i)}>×</button>}
                  <div className="two-col" style={{ marginBottom: "0.75rem" }}>
                    <div className="field-group"><div className="field-label">Company</div>
                      <input type="text" value={exp.company} onChange={e => setExpField(i, "company", e.target.value)} placeholder="Acme Corporation" /></div>
                    <div className="field-group"><div className="field-label">Job Title</div>
                      <input type="text" value={exp.title} onChange={e => setExpField(i, "title", e.target.value)} placeholder="Product Manager" /></div>
                  </div>
                  <div className="field-group"><div className="field-label">Dates</div>
                    <input type="text" value={exp.dates} onChange={e => setExpField(i, "dates", e.target.value)} placeholder="Jan 2022 – Present" /></div>
                  <div className="field-group"><div className="field-label">Bullet Points (one per line)</div>
                    <textarea rows={4} value={exp.bullets} onChange={e => setExpField(i, "bullets", e.target.value)} placeholder={"Led team of 8 engineers to deliver new payment system 2 weeks ahead of schedule.\nReduced API response time by 40% through caching layer implementation."} />
                  </div>
                  <button className="btn btn-outline" style={{ fontSize: "12px", padding: "0.5rem 1rem" }}
                    onClick={() => enhanceBullets(i)} disabled={loading || !exp.bullets}>✦ Improve Bullets</button>
                </div>
              ))}
              <button className="add-btn" onClick={addExp}>+ Add Experience</button>
            </div>

            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Education</div>
              {form.education.map((edu, i) => (
                <div key={i} className="exp-item">
                  {form.education.length > 1 && <button className="exp-remove" onClick={() => removeEdu(i)}>×</button>}
                  <div className="two-col">
                    <div className="field-group"><div className="field-label">School / University</div>
                      <input type="text" value={edu.school} onChange={e => setEduField(i, "school", e.target.value)} placeholder="Stanford University" /></div>
                    <div className="field-group"><div className="field-label">Degree</div>
                      <input type="text" value={edu.degree} onChange={e => setEduField(i, "degree", e.target.value)} placeholder="B.S. Computer Science" /></div>
                  </div>
                  <div className="two-col">
                    <div className="field-group"><div className="field-label">Dates</div>
                      <input type="text" value={edu.dates} onChange={e => setEduField(i, "dates", e.target.value)} placeholder="2017–2021" /></div>
                    <div className="field-group"><div className="field-label">Details (GPA, honors, etc.)</div>
                      <input type="text" value={edu.details} onChange={e => setEduField(i, "details", e.target.value)} placeholder="GPA 3.9, Magna Cum Laude" /></div>
                  </div>
                </div>
              ))}
              <button className="add-btn" onClick={addEdu}>+ Add Education</button>
            </div>

            <div className="btn-row">
              <button className="btn btn-gold" onClick={generateFullResume} disabled={loading}>✦ Generate AI Resume</button>
              <button className="btn btn-outline" onClick={() => { setPreviewMode(true); setEnhanced(null); }} disabled={loading}>Preview Resume</button>
              <button className="btn btn-ghost" onClick={() => { setTab("checker"); setCheckText(""); }}>Check This Resume →</button>
            </div>
          </>
        )}

        {tab === "builder" && previewMode && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <button className="btn btn-ghost" onClick={() => { setPreviewMode(false); setEnhanced(null); }}>← Back to Editor</button>
              {enhanced?.tip && <div style={{ fontSize: "12px", color: "var(--gold-dim)", fontFamily: "DM Mono, monospace" }}>AI Enhanced</div>}
            </div>
            <PreviewResume />
          </>
        )}

        {/* ── CHECKER TAB ── */}
        {tab === "checker" && (
          <>
            <div className="card">
              <div className="card-title"><div className="card-title-dot" />Paste Your Resume</div>
              <div className="field-group">
                <textarea rows={10} value={checkText} onChange={e => setCheckText(e.target.value)}
                  placeholder="Paste your resume text here to get a detailed AI analysis covering ATS compatibility, clarity, impact, and formatting…" />
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button className="btn btn-gold" onClick={checkResume} disabled={loading}>◈ Analyze Resume</button>
                {form.fullName && <button className="btn btn-outline" onClick={() => { setCheckText(resumeToText()); }} disabled={loading}>Use Builder Resume</button>}
              </div>
            </div>

            {checkResult && !checkResult.error && (
              <>
                <div className="card">
                  <div className="card-title"><div className="card-title-dot" />Overall Score</div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "1rem 0" }}>
                    <ScoreRing value={checkResult.overallScore} />
                    <div className="score-label">Overall Resume Score</div>
                  </div>
                  <div className="scores-grid">
                    {[["ATS", checkResult.atsScore], ["Clarity", checkResult.clarityScore], ["Impact", checkResult.impactScore], ["Format", checkResult.formattingScore]].map(([l, v]) => (
                      <div key={l} className="score-card">
                        <div className="score-card-val" style={{ color: v >= 75 ? "var(--green)" : v >= 50 ? "var(--gold)" : "var(--red)" }}>{v}</div>
                        <div className="score-card-label">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <div className="card-title"><div className="card-title-dot" />Issues & Feedback</div>
                  <div className="issue-list">
                    {checkResult.issues?.map((issue, i) => (
                      <div key={i} className={`issue issue-${issue.type}`}>
                        <div className={`issue-dot dot-${issue.type}`} />
                        <span>{issue.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {checkResult.topStrengths?.length > 0 && (
                  <div className="card">
                    <div className="card-title"><div className="card-title-dot" />Top Strengths</div>
                    <div className="issue-list">
                      {checkResult.topStrengths.map((s, i) =>
                        <div key={i} className="issue issue-good"><div className="issue-dot dot-good" /><span>{s}</span></div>
                      )}
                    </div>
                  </div>
                )}

                {checkResult.quickFixes?.length > 0 && (
                  <div className="card">
                    <div className="card-title"><div className="card-title-dot" />Quick Fixes</div>
                    <div className="issue-list">
                      {checkResult.quickFixes.map((f, i) =>
                        <div key={i} className="issue issue-warn"><div className="issue-dot dot-warn" /><span>{f}</span></div>
                      )}
                    </div>
                    <div className="btn-row">
                      <button className="btn btn-gold" onClick={() => setTab("corrector")}>Apply Corrections →</button>
                    </div>
                  </div>
                )}
              </>
            )}
            {checkResult?.error && <div className="card"><p style={{ color: "var(--red)", fontSize: "14px" }}>Analysis failed. Please try again.</p></div>}
          </>
        )}

        {/* ── CORRECTOR TAB ── */}
        {tab === "corrector" && (
          <>
            <div className="card">
              <div className="card-title"><div className="card-title-dot" />AI Resume Corrector</div>
              <p style={{ color: "var(--cream-dim)", fontSize: "14px", lineHeight: "1.7", marginBottom: "1.25rem" }}>
                Paste your resume below (or use your builder resume) and let AI rewrite it with stronger language, better structure, and ATS-optimized content.
              </p>
              <div className="field-group">
                <textarea rows={10} value={checkText} onChange={e => setCheckText(e.target.value)}
                  placeholder="Paste resume text here…" />
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button className="btn btn-gold" onClick={correctResume} disabled={loading}>⟳ Correct & Improve</button>
                {form.fullName && <button className="btn btn-outline" onClick={() => setCheckText(resumeToText())} disabled={loading}>Use Builder Resume</button>}
              </div>
            </div>

            {corrected && !corrected.error && (
              <div className="card">
                <div className="card-title"><div className="card-title-dot" />Corrected Resume</div>
                {corrected.overallFeedback && (
                  <div className="issue issue-good" style={{ marginBottom: "1.25rem" }}>
                    <div className="issue-dot dot-good" /><span>{corrected.overallFeedback}</span>
                  </div>
                )}
                {corrected.summary && (
                  <div className="corrected-section">
                    <h4>Professional Summary</h4>
                    <p>{corrected.summary}</p>
                  </div>
                )}
                {corrected.skills && (
                  <div className="corrected-section">
                    <h4>Skills</h4>
                    <p>{corrected.skills}</p>
                  </div>
                )}
                {corrected.experience?.map((exp, i) => exp && (
                  <div key={i} className="corrected-section">
                    <h4>Experience {i + 1}</h4>
                    <p style={{ whiteSpace: "pre-line" }}>{exp.replace(/\|\|/g, "\n")}</p>
                  </div>
                ))}
                <div className="btn-row">
                  <button className="btn btn-outline" onClick={() => {
                    if (corrected.summary) setField("summary", corrected.summary);
                    if (corrected.skills) setField("skills", corrected.skills);
                    setTab("builder");
                  }}>← Apply to Builder</button>
                </div>
              </div>
            )}
            {corrected?.error && <div className="card"><p style={{ color: "var(--red)", fontSize: "14px" }}>Correction failed. Please try again.</p></div>}
          </>
        )}
      </div>
    </>
  );
}

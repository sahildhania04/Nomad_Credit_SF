(function () {
  if (!window.React || !window.ReactDOM) {
    document.getElementById("root").innerHTML =
      '<main class="load-fallback"><h1>React could not load</h1><p>Connect to the internet and refresh this prototype. The app itself is frontend-only and uses local mock data.</p></main>';
    return;
  }

  const { useEffect, useMemo, useState } = React;
  const h = React.createElement;

  const icons = {
    search:
      "M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z",
    grad:
      "M3 8l9-4 9 4-9 4-9-4zm3 3.2v4.1c1.8 1.7 3.8 2.5 6 2.5s4.2-.8 6-2.5v-4.1",
    clock:
      "M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    map:
      "M12 21s7-4.7 7-11a7 7 0 1 0-14 0c0 6.3 7 11 7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    spark:
      "M12 2l1.6 5.4L19 9l-5.4 1.6L12 16l-1.6-5.4L5 9l5.4-1.6L12 2zm7 12l.8 2.7L22 18l-2.2.7L19 21l-.8-2.3L16 18l2.2-1.3L19 14zM5 14l.8 2.7L8 18l-2.2.7L5 21l-.8-2.3L2 18l2.2-1.3L5 14z",
    user:
      "M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    arrow:
      "M5 12h14m-6-6 6 6-6 6",
    shield:
      "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    target:
      "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    close:
      "M18 6 6 18M6 6l12 12",
    check:
      "M20 6 9 17l-5-5",
    alert:
      "M12 9v4m0 4h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
    sliders:
      "M4 7h10m4 0h2M4 17h2m4 0h10M8 5v4m8 6v4",
  };

  const scholarships = [
    {
      id: 1,
      name: "Strathclyde Excellence Scholarship 2026",
      university: "University of Strathclyde",
      amount: "GBP 1,000 per year",
      degree: "Bachelor's/Undergraduate",
      degreeKey: "undergraduate",
      destination: "United Kingdom",
      countryKey: "uk",
      nationality: "Not specified",
      courses: "All subjects offered by the university",
      deadline: "Jan 1, 2030",
      logo: "S",
      logoClass: "logo-blue",
      tags: ["Fast match", "Partial funding"],
      criteria: {
        gpa: 70,
        english: 6.5,
        admit: "applied",
      },
    },
    {
      id: 2,
      name: "BITS-RMIT PhD Program 2024-29",
      university: "RMIT University",
      amount: "Tuition support and stipend",
      degree: "Doctorate (PhD)",
      degreeKey: "phd",
      destination: "Australia",
      countryKey: "australia",
      nationality: "Not specified",
      courses: "Selected research subjects offered",
      deadline: "Jan 1, 2029",
      logo: "R",
      logoClass: "logo-red",
      tags: ["Research fit", "Competitive"],
      criteria: {
        gpa: 78,
        english: 7,
        admit: "shortlisted",
      },
    },
    {
      id: 3,
      name: "Global STEM Merit Award 2026",
      university: "Manchester Metropolitan University",
      amount: "Up to GBP 4,000",
      degree: "Master's/Postgraduate",
      degreeKey: "masters",
      destination: "United Kingdom",
      countryKey: "uk",
      nationality: "India eligible",
      courses: "STEM, data, engineering, and business analytics",
      deadline: "Apr 15, 2027",
      logo: "M",
      logoClass: "logo-navy",
      tags: ["High value", "India eligible"],
      criteria: {
        gpa: 74,
        english: 6.5,
        admit: "offer",
      },
    },
  ];

  const initialProfile = {
    nationality: "India",
    degree: "masters",
    destination: "uk",
    course: "Business Analytics",
    gpa: "78",
    english: "7",
    admit: "applied",
    budget: "medium",
    goal: "maximize_funding",
  };

  function Icon({ name, className }) {
    return h(
      "svg",
      {
        className: className || "icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      h("path", { d: icons[name] })
    );
  }

  function scoreScholarship(profile, scholarship) {
    let score = 34;
    const reasons = [];
    const gaps = [];
    const gpa = Number(profile.gpa || 0);
    const english = Number(profile.english || 0);

    if (profile.degree === scholarship.degreeKey) {
      score += 20;
      reasons.push("Degree level matches this scholarship.");
    } else {
      gaps.push("Switch the degree filter or target scholarships aligned to your current study level.");
    }

    if (profile.destination === scholarship.countryKey) {
      score += 18;
      reasons.push("Destination country aligns with the award.");
    } else {
      gaps.push(`This award is for ${scholarship.destination}; add that destination if it is on your shortlist.`);
    }

    if (gpa >= scholarship.criteria.gpa) {
      score += 14;
      reasons.push("Academic score clears the likely merit threshold.");
    } else if (gpa >= scholarship.criteria.gpa - 5) {
      score += 7;
      gaps.push("Your GPA is close; highlight rank, projects, or a strong SOP to offset the margin.");
    } else {
      gaps.push("Raise the academic profile or prioritize awards with broader merit bands.");
    }

    if (english >= scholarship.criteria.english) {
      score += 8;
      reasons.push("English test score looks scholarship-ready.");
    } else {
      gaps.push(`Aim for IELTS ${scholarship.criteria.english}+ or equivalent before applying.`);
    }

    const admitRank = { exploring: 0, applied: 1, shortlisted: 2, offer: 3 };
    if (admitRank[profile.admit] >= admitRank[scholarship.criteria.admit]) {
      score += 6;
      reasons.push("Your admit stage is strong enough for this application path.");
    } else {
      gaps.push("Move from research to application/admit stage to improve confidence.");
    }

    if (profile.goal === "maximize_funding" && scholarship.amount.toLowerCase().includes("up to")) {
      score += 4;
    }

    const finalScore = Math.max(38, Math.min(98, score));
    return {
      score: finalScore,
      band: finalScore >= 82 ? "Strong match" : finalScore >= 68 ? "Good match" : "Needs work",
      reasons: reasons.slice(0, 4),
      gaps: gaps.slice(0, 4),
    };
  }

  function rankedScholarships(profile) {
    return scholarships
      .map((item) => ({ ...item, result: scoreScholarship(profile, item) }))
      .sort((a, b) => b.result.score - a.result.score);
  }

  function Header() {
    return h(
      "header",
      { className: "sticky top-0 z-30 border-b border-blue-100 bg-white/90 backdrop-blur-xl" },
      h(
        "div",
        { className: "mx-auto flex max-w-[1780px] items-center justify-between gap-4 px-5 py-3 md:px-10" },
        h(
          "div",
          { className: "flex items-center gap-6" },
          h("div", { className: "nomad-logo", "aria-label": "Nomad Credit" }, h("span", null, "NOMAD"), h("small", null, "CREDIT")),
          h(
            "nav",
            { className: "hidden items-center gap-6 text-[15px] font-extrabold text-slate-900 lg:flex" },
            ["Admissions", "Scholarships", "Student Loan", "Banking"].map((item) => h("a", { key: item, href: "#" }, item)),
            h("span", { className: "rounded-full bg-violet-600 px-3 py-1 text-xs text-white" }, "New"),
            h("a", { href: "#" }, "US Credit Card"),
            h("a", { href: "#" }, "Refinancing")
          )
        ),
        h(
          "div",
          { className: "hidden min-w-[320px] max-w-[780px] flex-1 items-center rounded-xl border border-slate-200 bg-white shadow-sm md:flex" },
          h("input", { className: "h-11 flex-1 rounded-xl px-5 text-sm font-semibold outline-none", placeholder: "Search scholarships, universities, countries" }),
          h("button", { className: "grid h-11 w-14 place-items-center border-l border-slate-200 text-slate-400", "aria-label": "Search" }, h(Icon, { name: "search", className: "h-5 w-5" }))
        ),
        h(
          "div",
          { className: "flex items-center gap-3" },
          h("button", { className: "hidden font-bold text-nomad-blue md:block" }, "Log in"),
          h("button", { className: "rounded-lg border border-nomad-blue px-4 py-2 text-sm font-extrabold text-nomad-blue shadow-sm md:px-5" }, "Get started")
        )
      )
    );
  }

  function SelectBox({ label, placeholder }) {
    return h(
      "label",
      { className: "filter-field" },
      h("span", null, label),
      h(
        "button",
        { className: "filter-select", type: "button" },
        placeholder,
        h("span", { "aria-hidden": "true" }, "v")
      )
    );
  }

  function FilterSidebar() {
    return h(
      "aside",
      { className: "panel filter-panel" },
      h("div", { className: "flex items-center justify-between" }, h("h2", null, "Filters"), h("button", null, "Clear All")),
      h(SelectBox, { label: "Nationality", placeholder: "Search nationality" }),
      h(SelectBox, { label: "Degree", placeholder: "Search degree" }),
      h(SelectBox, { label: "Destination", placeholder: "Search destination" }),
      h(SelectBox, { label: "University", placeholder: "Search universities" })
    );
  }

  function ExpertCard() {
    const fields = ["Full Name", "Phone Number", "Email", "Destination Country", "Degree Type", "University Admit Stage"];
    return h(
      "aside",
      { className: "expert-card" },
      h("h2", null, "Speak to an Expert"),
      h("p", null, "It's completely free"),
      fields.map((field) =>
        h(
          "label",
          { key: field },
          h("span", null, field),
          h("input", { placeholder: field === "Phone Number" ? "+91   Enter your number" : field === "Full Name" ? "Enter your name" : field, readOnly: true })
        )
      ),
      h("small", null, "By continuing, you agree to Nomad Credit's Terms of Use and Privacy Policy"),
      h("button", null, "Book Free Consultation")
    );
  }

  function EligibilitySpotlight({ onOpen }) {
    return h(
      "section",
      { className: "eligibility-spotlight" },
      h(
        "div",
        { className: "spotlight-copy" },
        h("span", { className: "eyebrow" }, "New AI-powered scholarship fit check"),
        h("h2", null, "Know your eligibility before you spend time applying."),
        h("p", null, "Answer a few profile questions and get a mock match score, application gaps, and scholarships worth prioritizing.")
      ),
      h(
        "div",
        { className: "spotlight-actions" },
        h(
          "div",
          { className: "mini-score" },
          h("strong", null, "2 min"),
          h("span", null, "profile check")
        ),
        h("button", { className: "primary-btn", onClick: () => onOpen(scholarships[0]) }, h(Icon, { name: "spark" }), "Check Eligibility")
      )
    );
  }

  function Detail({ icon, label, value }) {
    return h(
      "div",
      { className: "detail-row" },
      h("span", { className: "detail-icon" }, h(Icon, { name: icon })),
      h("div", null, h("b", null, label), h("p", null, value))
    );
  }

  function ScholarshipCard({ scholarship, onCheck }) {
    return h(
      "article",
      { className: "scholarship-card" },
      h(
        "div",
        { className: "card-top" },
        h("div", { className: `school-logo ${scholarship.logoClass}` }, scholarship.logo),
        h(
          "div",
          null,
          h("h3", null, scholarship.name),
          h("p", null, scholarship.university),
          h("div", { className: "tag-row" }, scholarship.tags.map((tag) => h("span", { key: tag }, tag)))
        )
      ),
      h(
        "div",
        { className: "detail-grid" },
        h(Detail, { icon: "grad", label: "Eligible Degrees", value: scholarship.degree }),
        h(Detail, { icon: "clock", label: "Deadline", value: scholarship.deadline }),
        h(Detail, { icon: "shield", label: "Eligible Nationalities", value: scholarship.nationality }),
        h(Detail, { icon: "map", label: "Eligible Destinations", value: scholarship.destination }),
        h(Detail, { icon: "spark", label: "Eligible Courses", value: scholarship.courses })
      ),
      h(
        "div",
        { className: "card-actions" },
        h("div", null, h("span", null, "Award value"), h("strong", null, scholarship.amount)),
        h("button", { className: "secondary-btn", onClick: () => onCheck(scholarship) }, "Check Eligibility"),
        h("button", { className: "know-btn" }, "Know More")
      )
    );
  }

  function Field({ label, children }) {
    return h("label", { className: "form-field" }, h("span", null, label), children);
  }

  function EligibilityForm({ profile, setProfile, selected, onSubmit }) {
    const update = (key) => (event) => setProfile({ ...profile, [key]: event.target.value });
    return h(
      "form",
      {
        className: "checker-form",
        onSubmit: (event) => {
          event.preventDefault();
          onSubmit();
        },
      },
      h(
        "div",
        { className: "modal-intro" },
        h("span", { className: "eyebrow" }, "Eligibility checker"),
        h("h2", null, selected ? selected.name : "Find your best scholarship matches"),
        h("p", null, "Mock AI scoring estimates fit based on degree, destination, GPA, English score, and admit stage.")
      ),
      h(
        "div",
        { className: "form-grid" },
        h(Field, { label: "Nationality" }, h("select", { value: profile.nationality, onChange: update("nationality") }, ["India", "Nigeria", "Vietnam", "United States", "Nepal"].map((item) => h("option", { key: item }, item)))),
        h(Field, { label: "Target degree" }, h("select", { value: profile.degree, onChange: update("degree") }, h("option", { value: "undergraduate" }, "Bachelor's/Undergraduate"), h("option", { value: "masters" }, "Master's/Postgraduate"), h("option", { value: "phd" }, "Doctorate (PhD)"))),
        h(Field, { label: "Destination" }, h("select", { value: profile.destination, onChange: update("destination") }, h("option", { value: "uk" }, "United Kingdom"), h("option", { value: "australia" }, "Australia"), h("option", { value: "usa" }, "United States"), h("option", { value: "canada" }, "Canada"))),
        h(Field, { label: "Course interest" }, h("input", { value: profile.course, onChange: update("course"), placeholder: "e.g. Business Analytics" })),
        h(Field, { label: "Academic score (%)" }, h("input", { type: "number", min: "0", max: "100", value: profile.gpa, onChange: update("gpa") })),
        h(Field, { label: "IELTS / equivalent" }, h("input", { type: "number", min: "0", max: "9", step: "0.5", value: profile.english, onChange: update("english") })),
        h(Field, { label: "University admit stage" }, h("select", { value: profile.admit, onChange: update("admit") }, h("option", { value: "exploring" }, "Exploring universities"), h("option", { value: "applied" }, "Applications started"), h("option", { value: "shortlisted" }, "University shortlisted"), h("option", { value: "offer" }, "Offer received"))),
        h(Field, { label: "Primary goal" }, h("select", { value: profile.goal, onChange: update("goal") }, h("option", { value: "maximize_funding" }, "Maximize funding"), h("option", { value: "fast_apply" }, "Apply quickly"), h("option", { value: "prestige" }, "Prefer top universities")))
      ),
      h(
        "div",
        { className: "trust-strip" },
        h("span", null, h(Icon, { name: "shield" }), "No backend. Demo uses local mock scoring."),
        h("span", null, h(Icon, { name: "target" }), "Results update instantly for PM walkthroughs.")
      ),
      h(
        "div",
        { className: "modal-actions" },
        h("button", { className: "primary-btn", type: "submit" }, h(Icon, { name: "spark" }), "Generate Eligibility Score")
      )
    );
  }

  function ScoringState() {
    return h(
      "div",
      { className: "scoring-state" },
      h("div", { className: "scanner" }, h(Icon, { name: "spark" })),
      h("h2", null, "Analyzing your profile"),
      h("p", null, "Matching degree, destination, scores, admit stage, and funding intent against scholarship criteria."),
      h("div", { className: "progress-line" }, h("span", null))
    );
  }

  function ResultsScreen({ profile, selected, onBack, onCheck }) {
    const ranked = useMemo(() => rankedScholarships(profile), [profile]);
    const target = ranked.find((item) => item.id === selected.id) || ranked[0];
    const suggestions = [
      "Add your admit or application proof before applying to boost credibility.",
      "Use a scholarship-specific SOP paragraph tied to academic merit and funding need.",
      "Shortlist 3 to 5 awards with matching destination and degree level instead of applying broadly.",
    ];
    if (Number(profile.english) < 7) {
      suggestions.unshift("Retake IELTS or submit an equivalent score to unlock more high-confidence matches.");
    }

    return h(
      "div",
      { className: "results-screen" },
      h(
        "div",
        { className: "results-hero" },
        h(
          "div",
          null,
          h("span", { className: "eyebrow" }, "Eligibility results"),
          h("h2", null, target.name),
          h("p", null, `Based on a ${profile.degree} profile targeting ${target.destination}, this scholarship is a ${target.result.band.toLowerCase()}.`)
        ),
        h(
          "div",
          { className: "score-ring", style: { "--score": `${target.result.score * 3.6}deg` } },
          h("strong", null, target.result.score),
          h("span", null, "/100")
        )
      ),
      h(
        "div",
        { className: "results-grid" },
        h(
          "section",
          { className: "result-panel" },
          h("h3", null, h(Icon, { name: "check" }), "Why you match"),
          target.result.reasons.length
            ? target.result.reasons.map((item) => h("p", { key: item }, item))
            : h("p", null, "This award has some fit, but the profile needs a stronger destination or degree match.")
        ),
        h(
          "section",
          { className: "result-panel" },
          h("h3", null, h(Icon, { name: "alert" }), "Gaps to improve"),
          target.result.gaps.length
            ? target.result.gaps.map((item) => h("p", { key: item }, item))
            : h("p", null, "No major gaps detected in this mock profile.")
        )
      ),
      h(
        "section",
        { className: "suggestion-panel" },
        h("h3", null, "Suggested next steps"),
        h("div", { className: "suggestion-list" }, suggestions.slice(0, 3).map((item) => h("div", { key: item }, h(Icon, { name: "arrow" }), h("span", null, item))))
      ),
      h(
        "section",
        { className: "recommended-panel" },
        h("div", { className: "section-heading" }, h("h3", null, "Recommended scholarships"), h("span", null, "Ranked by mock fit score")),
        h(
          "div",
          { className: "recommended-list" },
          ranked.map((item) =>
            h(
              "button",
              { key: item.id, className: "recommend-card", onClick: () => onCheck(item) },
              h("div", { className: `school-logo ${item.logoClass}` }, item.logo),
              h("div", null, h("strong", null, item.name), h("span", null, `${item.destination} - ${item.degree}`)),
              h("b", null, `${item.result.score}%`)
            )
          )
        )
      ),
      h("div", { className: "modal-actions" }, h("button", { className: "ghost-btn", onClick: onBack }, "Edit profile"), h("button", { className: "primary-btn" }, "Save shortlist"))
    );
  }

  function EligibilityModal({ open, selected, onClose, onSwitchScholarship }) {
    const [profile, setProfile] = useState(initialProfile);
    const [step, setStep] = useState("form");

    useEffect(() => {
      if (open) {
        setStep("form");
      }
    }, [open]);

    if (!open) return null;

    const runScoring = () => {
      setStep("scoring");
      window.setTimeout(() => setStep("results"), 900);
    };

    return h(
      "div",
      { className: "modal-shell", role: "dialog", "aria-modal": "true" },
      h("button", { className: "modal-backdrop", onClick: onClose, "aria-label": "Close eligibility checker" }),
      h(
        "div",
        { className: "modal-card" },
        h("button", { className: "close-btn", onClick: onClose, "aria-label": "Close" }, h(Icon, { name: "close" })),
        step === "form" && h(EligibilityForm, { profile, setProfile, selected, onSubmit: runScoring }),
        step === "scoring" && h(ScoringState),
        step === "results" && h(ResultsScreen, { profile, selected, onBack: () => setStep("form"), onCheck: onSwitchScholarship })
      )
    );
  }

  function App() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedScholarship, setSelectedScholarship] = useState(scholarships[0]);

    const openChecker = (scholarship) => {
      setSelectedScholarship(scholarship);
      setModalOpen(true);
    };

    return h(
      React.Fragment,
      null,
      h(Header),
      h(
        "main",
        { className: "page-shell" },
        h(
          "section",
          { className: "listing-hero" },
          h("div", null, h("h1", null, "Study Abroad Scholarships for International Students"), h("p", null, "Explore top opportunities from countries around the world, compare eligibility criteria, and get a fast confidence score before you apply."))
        ),
        h(
          "section",
          { className: "content-grid" },
          h(FilterSidebar),
          h(
            "div",
            { className: "main-column" },
            h(EligibilitySpotlight, { onOpen: openChecker }),
            scholarships.map((scholarship) => h(ScholarshipCard, { key: scholarship.id, scholarship, onCheck: openChecker }))
          ),
          h(ExpertCard)
        )
      ),
      h(EligibilityModal, { open: modalOpen, selected: selectedScholarship, onClose: () => setModalOpen(false), onSwitchScholarship: setSelectedScholarship })
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();

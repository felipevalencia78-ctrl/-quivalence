// App React – QCM (comparaison : équivalence)
// Thème : aussi / autant / autant de / le-la-les même(s) / pareil(le)
// Version gamifiée: Home (règles) → Quiz (20 Q) → Résultats + Révision
// ✅ QCM (une seule bonne réponse) + bouton Vérifier + feedback
// Colle ce fichier dans src/App.jsx (Vite + React)

import React, { useMemo, useState } from "react";

// -----------------------------
// Helpers
// -----------------------------
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

// -----------------------------
// Contenu pédagogique (QCM)
// -----------------------------
// Rappels:
//  - Adj/Adv  : aussi ... que
//  - Nom (quantité) : autant de ... que
//  - Verbe : autant ... que
//  - Identité (nom) : le/la/les même(s) ... que
//  - Adjectif : pareil(le) (accord)

const QUESTIONS = [
  // aussi ... que (adj / adv)
  {
    id: 1,
    type: "aussi (adj) + que",
    prompt: "Complétez la phrase :",
    sentence: "Il est ____ grand que son frère.",
    options: [
      { id: "a", text: "aussi", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "pareil", correct: false },
    ],
    feedback: "Avec un adjectif, on utilise aussi ... que.",
  },
  {
    id: 2,
    type: "aussi (adj) + que",
    prompt: "Complétez la phrase :",
    sentence: "Elle est ____ intelligente que sa sœur.",
    options: [
      { id: "a", text: "aussi", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "les mêmes", correct: false },
    ],
    feedback: "Avec un adjectif, on utilise aussi ... que.",
  },
  {
    id: 3,
    type: "aussi (adj) + que",
    prompt: "Complétez la phrase :",
    sentence: "Ce film est ____ intéressant que le livre.",
    options: [
      { id: "a", text: "aussi", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "le même", correct: false },
    ],
    feedback: "Avec un adjectif, on utilise aussi ... que.",
  },
  {
    id: 4,
    type: "aussi (adv) + que",
    prompt: "Complétez la phrase :",
    sentence: "Il travaille ____ efficacement que toi.",
    options: [
      { id: "a", text: "aussi", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "autant de", correct: false },
    ],
    feedback: "Avec un adverbe, on utilise aussi ... que.",
  },
  {
    id: 5,
    type: "aussi bien que (adv)",
    prompt: "Complétez la phrase :",
    sentence: "Elle parle français ____ sa mère.",
    options: [
      { id: "a", text: "aussi bien que", correct: true },
      { id: "b", text: "aussi", correct: false },
      { id: "c", text: "autant de", correct: false },
    ],
    feedback: "Avec un adverbe, on peut dire aussi bien que / aussi mal que.",
  },
  {
    id: 6,
    type: "aussi mal que (adv)",
    prompt: "Complétez la phrase :",
    sentence: "Je chante ____ toi !",
    options: [
      { id: "a", text: "aussi mal que", correct: true },
      { id: "b", text: "aussi", correct: false },
      { id: "c", text: "autant de", correct: false },
    ],
    feedback: "Avec un adverbe, on utilise aussi ... que.",
  },
  {
    id: 7,
    type: "aussi (adv) + que",
    prompt: "Complétez la phrase :",
    sentence: "Il parle ____ clairement que moi.",
    options: [
      { id: "a", text: "aussi", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "autant de", correct: false },
    ],
    feedback: "Avec un adverbe, on utilise aussi ... que.",
  },

  // autant de ... que (nom = quantité)
  {
    id: 8,
    type: "autant de (nom) + que",
    prompt: "Complétez la phrase :",
    sentence: "Il a ____ travail que moi.",
    options: [
      { id: "a", text: "autant de", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Pour une quantité, on utilise autant de ... que.",
  },
  {
    id: 9,
    type: "autant de (nom) + que",
    prompt: "Complétez la phrase :",
    sentence: "Elle boit ____ eau que toi.",
    options: [
      { id: "a", text: "autant d'", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Devant une voyelle, on écrit autant d'.",
  },
  {
    id: 10,
    type: "autant de (nom) + que",
    prompt: "Complétez la phrase :",
    sentence: "Nous avons ____ temps que vous.",
    options: [
      { id: "a", text: "autant de", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "les mêmes", correct: false },
    ],
    feedback: "Pour une quantité, on utilise autant de ... que.",
  },
  {
    id: 11,
    type: "autant de (nom) + que",
    prompt: "Complétez la phrase :",
    sentence: "Tu achètes ____ livres que lui.",
    options: [
      { id: "a", text: "autant de", correct: true },
      { id: "b", text: "aussi", correct: false },
      { id: "c", text: "autant", correct: false },
    ],
    feedback: "Avec un nom, on dit autant de + nom.",
  },
  {
    id: 12,
    type: "autant de (nom) + que",
    prompt: "Complétez la phrase :",
    sentence: "Ils ont ____ amis que nous.",
    options: [
      { id: "a", text: "autant d'", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Devant une voyelle, on écrit autant d'.",
  },
  {
    id: 13,
    type: "le/la/les même(s) + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Nous prenons ____ bus que vous.",
    options: [
      { id: "a", text: "le même", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Pour exprimer l'identité (même objet/nom), on utilise le/la/les même(s) + nom + que.",
  },

  // autant ... que (verbe)
  {
    id: 14,
    type: "autant (verbe) + que",
    prompt: "Complétez la phrase :",
    sentence: "Il s'intéresse ____ à la musique qu'au sport.",
    options: [
      { id: "a", text: "autant", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "les mêmes", correct: false },
    ],
    feedback: "Avec un verbe, on utilise autant ... que.",
  },
  {
    id: 15,
    type: "autant (verbe) + que",
    prompt: "Complétez la phrase :",
    sentence: "Je t'aime ____ que mes amis.",
    options: [
      { id: "a", text: "autant", correct: true },
      { id: "b", text: "aussi", correct: false },
      { id: "c", text: "le même", correct: false },
    ],
    feedback: "Avec un verbe, on utilise autant ... que.",
  },
  {
    id: 16,
    type: "autant (verbe)",
    prompt: "Complétez la phrase :",
    sentence: "Elle voyage ____ qu'avant.",
    options: [
      { id: "a", text: "autant", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Avec un verbe, on utilise autant.",
  },
  {
    id: 17,
    type: "le/la/les même(s) + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Ils habitent dans ____ quartier que nous.",
    options: [
      { id: "a", text: "le même", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "pareil", correct: false },
    ],
    feedback: "Ici, on compare l'identité (le même quartier), pas la quantité ou l'intensité.",
  },

  // le/la/les même(s) ... que (identité)
  {
    id: 18,
    type: "le/la/les même(s) + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Il a ____ prénom que son père.",
    options: [
      { id: "a", text: "le même", correct: true },
      { id: "b", text: "pareil", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Pour exprimer l'identité, on utilise le/la/les même(s) ... que.",
  },
  {
    id: 19,
    type: "le/la/les même(s) + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Elles ont ____ idées que nous.",
    options: [
      { id: "a", text: "les mêmes", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Pour l'identité, on dit les mêmes + nom.",
  },

  // pareil(le) (accord)
  {
    id: 20,
    type: "pareil(le) (accord)",
    prompt: "Complétez la phrase :",
    sentence: "Ces deux voitures sont ____. ",
    options: [
      { id: "a", text: "pareilles", correct: true },
      { id: "b", text: "pareil", correct: false },
      { id: "c", text: "le même", correct: false },
    ],
    feedback: "Pareil(le) signifie 'identique' et s'accorde : pareilles (féminin pluriel).",
  },

  // le/la même (féminin) + nom + que
  {
    id: 21,
    type: "le/la même + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Elle porte ____ robe que sa sœur.",
    options: [
      { id: "a", text: "la même", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "pareil", correct: false },
    ],
    feedback: "Pour exprimer l'identité au féminin, on utilise la même + nom + que.",
  },
  {
    id: 22,
    type: "le/la même + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Nous avons ____ voiture que nos voisins.",
    options: [
      { id: "a", text: "la même", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "les mêmes", correct: false },
    ],
    feedback: "Avec un nom féminin singulier, on dit la même + nom.",
  },
  {
    id: 23,
    type: "le/la même + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "J'ai ____ idée que toi.",
    options: [
      { id: "a", text: "la même", correct: true },
      { id: "b", text: "autant de", correct: false },
      { id: "c", text: "aussi", correct: false },
    ],
    feedback: "Avec un nom féminin, on utilise la même + nom + que.",
  },
  {
    id: 24,
    type: "le/la même + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Marie choisit ____ couleur que Julie.",
    options: [
      { id: "a", text: "la même", correct: true },
      { id: "b", text: "autant", correct: false },
      { id: "c", text: "le même", correct: false },
    ],
    feedback: "Couleur est féminin : la même couleur.",
  },
  {
    id: 25,
    type: "le/la même + nom + que",
    prompt: "Complétez la phrase :",
    sentence: "Ils prennent ____ route que nous.",
    options: [
      { id: "a", text: "la même", correct: true },
      { id: "b", text: "pareilles", correct: false },
      { id: "c", text: "autant de", correct: false },
    ],
    feedback: "Route est féminin : la même route.",
  },
];

const XP_PER_GOOD = 10;

const THEMES = {
  light: {
    pageBg: "linear-gradient(135deg, #eef2ff 0%, #fdf2f8 50%, #ecfeff 100%)",
    text: "#111827",
    muted: "#374151",
    cardBg: "rgba(255, 255, 255, 0.78)",
    cardBorder: "rgba(229, 231, 235, 0.95)",
    shadow: "0 12px 30px rgba(0,0,0,0.10)",
    pillBg: "rgba(255, 255, 255, 0.65)",
    pillBorder: "rgba(229, 231, 235, 0.95)",
    secondaryBg: "rgba(255, 255, 255, 0.80)",
    secondaryText: "#111827",
    barBg: "rgba(229, 231, 235, 0.90)",
    barFill: "#111827",
  },
  dark: {
    pageBg: "linear-gradient(135deg, #0b1220 0%, #111827 40%, #0b1220 100%)",
    text: "#f9fafb",
    muted: "#cbd5e1",
    cardBg: "rgba(17, 24, 39, 0.72)",
    cardBorder: "rgba(148, 163, 184, 0.25)",
    shadow: "0 16px 40px rgba(0,0,0,0.55)",
    pillBg: "rgba(30, 41, 59, 0.70)",
    pillBorder: "rgba(148, 163, 184, 0.25)",
    secondaryBg: "rgba(30, 41, 59, 0.65)",
    secondaryText: "#f9fafb",
    barBg: "rgba(148, 163, 184, 0.25)",
    barFill: "#f9fafb",
  },
};

// -----------------------------
// Self-tests (dev only)
// -----------------------------
function runSelfTests() {
  if (!Array.isArray(QUESTIONS) || QUESTIONS.length !== 25) {
    throw new Error("Self-test failed: QUESTIONS must contain 25 items.");
  }

  const ids = QUESTIONS.map((q) => q.id);
  if (new Set(ids).size !== ids.length) {
    throw new Error("Self-test failed: question ids must be unique.");
  }

  for (const q of QUESTIONS) {
    if (!q.sentence || typeof q.sentence !== "string") {
      throw new Error("Self-test failed: each question must have a sentence.");
    }
    if (!q.sentence.includes("____")) {
      throw new Error("Self-test failed: each sentence must include '____'.");
    }
    if (!Array.isArray(q.options) || q.options.length < 2) {
      throw new Error("Self-test failed: each question must have options.");
    }
    if (q.options.filter((o) => o.correct).length !== 1) {
      throw new Error("Self-test failed: each question must have exactly one correct option.");
    }
  }
}

try {
  const mode = typeof import.meta !== "undefined" && import.meta.env ? import.meta.env.MODE : "production";
  if (typeof window !== "undefined" && mode !== "production") {
    runSelfTests();
  }
} catch (e) {
  // eslint-disable-next-line no-console
  console.error(e);
}

export default function App() {
  const [theme, setTheme] = useState("light");
  const t = THEMES[theme];

  const [screen, setScreen] = useState("home"); // home | quiz | results
  const [idx, setIdx] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState([]);

  // QCM state
  const [selectedId, setSelectedId] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Réponses vérifiées
  const [answersById, setAnswersById] = useState({});

  // Home state
  const [reviewOpen, setReviewOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  const q = quizQuestions[idx];

  const score = useMemo(() => Object.values(answersById).filter((a) => a.correct).length, [answersById]);
  const xp = useMemo(() => score * XP_PER_GOOD, [score]);

  function resetGame() {
    setIdx(0);
    setQuizQuestions([]);
    setSelectedId(null);
    setShowFeedback(false);
    setAnswersById({});
    setReviewOpen(false);
    setRulesOpen(false);
    setScreen("home");
  }

  function start() {
    // Shuffle questions + shuffle options inside each question
    const shuffled = shuffle(QUESTIONS).map((qq) => ({
      ...qq,
      options: shuffle(qq.options),
    }));
    setQuizQuestions(shuffled);
    setIdx(0);
    setSelectedId(null);
    setShowFeedback(false);
    setAnswersById({});
    setReviewOpen(false);
    setRulesOpen(false);
    setScreen("quiz");
  }

  function goHomeFromQuiz() {
    setScreen("home");
  }

  function resumeQuiz() {
    if (!quizQuestions.length) return;
    setScreen("quiz");

    const currentQ = quizQuestions[idx];
    if (!currentQ) return;

    const saved = answersById[currentQ.id];
    if (saved) {
      setSelectedId(saved.chosenId);
      setShowFeedback(true);
      return;
    }

    setSelectedId(null);
    setShowFeedback(false);
  }

  function verify() {
    if (!q) return;
    if (!selectedId) return;

    const chosen = q.options.find((o) => o.id === selectedId);
    if (!chosen) return;

    const correctOpt = q.options.find((o) => o.correct);
    const ok = Boolean(chosen.correct);

    setAnswersById((prev) => {
      const nextState = { ...prev };
      nextState[q.id] = {
        id: q.id,
        type: q.type,
        sentence: q.sentence,
        prompt: q.prompt,
        chosenId: chosen.id,
        chosenText: chosen.text,
        correct: ok,
        correctText: correctOpt ? correctOpt.text : "",
      };
      return nextState;
    });

    setShowFeedback(true);
  }

  function loadQuestionState(targetIdx) {
    const target = quizQuestions[targetIdx];
    if (!target) return;

    const saved = answersById[target.id];
    if (saved) {
      setSelectedId(saved.chosenId);
      setShowFeedback(true);
      return;
    }

    setSelectedId(null);
    setShowFeedback(false);
  }

  function next() {
    const last = idx >= quizQuestions.length - 1;
    if (last) {
      setScreen("results");
      return;
    }
    const newIdx = idx + 1;
    setIdx(newIdx);
    loadQuestionState(newIdx);
  }

  const progress = quizQuestions.length ? Math.round(((idx + 1) / quizQuestions.length) * 100) : 0;
  const isLast = quizQuestions.length ? idx >= quizQuestions.length - 1 : false;

  const cardStyle = {
    border: "1px solid " + t.cardBorder,
    borderRadius: 18,
    padding: 20,
    background:
      theme === "dark"
        ? "linear-gradient(180deg, rgba(15,23,42,0.95) 0%, rgba(30,64,175,0.55) 24%, rgba(59,130,246,0.25) 42%, " +
          t.cardBg +
          " 65%)"
        : "linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(30,64,175,0.45) 26%, rgba(59,130,246,0.20) 44%, " +
          t.cardBg +
          " 65%)",
    boxShadow: t.shadow,
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    maxHeight: "calc(100vh - 220px)",
    overflowY: "auto",
    overscrollBehavior: "contain",
  };

  const primary = {
    padding: "14px 36px",
    minWidth: 220,
    borderRadius: 999,
    border: "none",
    background:
      theme === "dark"
        ? "linear-gradient(135deg, #38bdf8 0%, #22c55e 100%)"
        : "linear-gradient(135deg, #6366f1 0%, #22c55e 100%)",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: 900,
    fontSize: 16,
    boxShadow: theme === "dark" ? "0 8px 24px rgba(56,189,248,0.35)" : "0 8px 24px rgba(99,102,241,0.35)",
  };

  const secondary = {
    padding: "12px 16px",
    borderRadius: 12,
    border: "1px solid " + t.pillBorder,
    background: t.secondaryBg,
    color: t.secondaryText,
    cursor: "pointer",
    fontWeight: 900,
  };

  const pill = {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: 999,
    background: t.pillBg,
    border: "1px solid " + t.pillBorder,
    fontSize: 12,
    color: t.text,
  };

  const feedbackText = useMemo(() => {
    if (!q) return "";
    return q.feedback || "Règle : comparaison d'égalité.";
  }, [q ? q.id : 0]);

  const verifiedCurrent = q ? Boolean(answersById[q.id]) : false;
  const currentSaved = q ? answersById[q.id] : null;

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { height: 100%; width: 100%; margin: 0; padding: 0; }
        #root { max-width: none !important; padding: 0 !important; text-align: initial !important; }
        body { overflow: hidden; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          height: "100vh",
          overflow: "hidden",
          background: t.pageBg,
          padding: "28px 14px",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
          color: t.text,
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          {/* Header + Theme toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <h1 style={{ margin: 0, fontSize: 28 }}>⚡ La comparaison : l'équivalence</h1>
              <p style={{ margin: "6px 0 0", color: t.muted }}>
                Objectif : utiliser <strong>aussi</strong>, <strong>autant</strong>, <strong>autant de</strong>,{" "}
                <strong>le/la/les même(s)</strong> et <strong>pareil(le)</strong> pour exprimer l'équivalence ou la ressemblance.
              </p>
            </div>
            <button
              style={{
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid " + t.pillBorder,
                background: t.secondaryBg,
                color: t.secondaryText,
                cursor: "pointer",
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
              onClick={() => setTheme((v) => (v === "light" ? "dark" : "light"))}
              title="Changer le thème"
              type="button"
            >
              {theme === "light" ? "🌙 Mode sombre" : "☀️ Mode clair"}
            </button>
          </div>

          {/* HOME */}
          {screen === "home" && (
            <div style={cardStyle}>
              <div style={{ marginBottom: 12 }}>
                <h2
                  style={{
                    margin: "0 0 14px",
                    fontSize: 20,
                    fontWeight: 900,
                    letterSpacing: "0.5px",
                    textAlign: "center",
                  }}
                >
                  Règle rapide
                </h2>

                <div style={{ display: "grid", gap: 10 }}>
                  <RuleCard theme={theme} t={t}>
                    <strong>aussi</strong> + adjectif/adverbe + <strong>que</strong>
                  </RuleCard>
                  <RuleCard theme={theme} t={t}>
                    <strong>autant de</strong> + nom + <strong>que</strong>
                  </RuleCard>
                  <RuleCard theme={theme} t={t}>
                    verbe + <strong>autant</strong> + ... + <strong>que</strong>
                  </RuleCard>
                  <RuleCard theme={theme} t={t}>
                    <strong>le/la/les même(s)</strong> + nom + <strong>que</strong> (identité)
                  </RuleCard>
                  <RuleCard theme={theme} t={t}>
                    <strong>pareil(le)</strong> = identique (accord)
                  </RuleCard>
                </div>
              </div>

              <div style={{ marginBottom: 14, textAlign: "center" }}>
                <h2 style={{ margin: "0 0 10px", fontSize: 18, textAlign: "center" }}>Exemples</h2>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, lineHeight: 1.7 }}>
                  <li style={{ marginBottom: 6 }}>
                    Il est <strong>aussi</strong> blond <strong>que</strong> son père.
                  </li>
                  <li style={{ marginBottom: 6 }}>
                    Il achète <strong>autant de</strong> vêtements <strong>que</strong> moi.
                  </li>
                  <li style={{ marginBottom: 6 }}>
                    Il s'intéresse <strong>autant</strong> à la mode <strong>qu'</strong>au sport.
                  </li>
                  <li>
                    Ces deux robes sont <strong>pareilles</strong>.
                  </li>
                </ul>
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: 10, gap: 10, flexWrap: "wrap" }}>
                <button style={primary} onClick={start} type="button">
                  S'entraîner
                </button>
                {quizQuestions.length > 0 && (
                  <button style={primary} onClick={resumeQuiz} type="button">
                    Reprendre
                  </button>
                )}
              </div>
            </div>
          )}

          {/* QUIZ */}
          {screen === "quiz" && q && (
            <div style={cardStyle}>
              {/* Score / XP / Progress */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <span style={pill}>
                    Question {idx + 1} / {quizQuestions.length}
                  </span>
                  <span style={pill}>Score: {score}</span>
                  <span style={pill}>XP: ⚡ {xp}</span>
                </div>
                <div style={{ minWidth: 220, flex: 1 }}>
                  <div style={{ height: 10, background: t.barBg, borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ width: progress + "%", height: "100%", background: t.barFill }} />
                  </div>
                  <div style={{ fontSize: 12, color: t.muted, marginTop: 4, textAlign: "right" }}>{progress}%</div>
                </div>
              </div>

              <div key={q.id} style={{ marginBottom: 10, animation: "fadeIn 220ms ease-out" }}>
                {/* Bandeau consigne */}
                <div
                  style={{
                    marginBottom: 10,
                    padding: "8px 12px",
                    borderRadius: 999,
                    background: theme === "dark" ? "rgba(30,41,59,0.65)" : "rgba(243,244,246,0.95)",
                    border: "1px solid " + t.pillBorder,
                    textAlign: "center",
                    fontWeight: 900,
                  }}
                >
                  {q.prompt}
                </div>

                {/* Phrase */}
                <div style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.35, textAlign: "center", marginTop: 2 }}>
                  {q.sentence}
                </div>

                {/* Options */}
                <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
                  {q.options.map((opt) => {
                    const isSelected = selectedId === opt.id;
                    const locked = showFeedback;

                    const baseBg = theme === "dark" ? "rgba(30,41,59,0.55)" : "rgba(249,250,251,0.9)";
                    const selectedBg = theme === "dark" ? "rgba(99,102,241,0.25)" : "rgba(99,102,241,0.12)";

                    let outline = "1px solid " + t.pillBorder;
                    if (locked && currentSaved) {
                      if (opt.correct) outline = "1px solid rgba(34,197,94,0.85)";
                      if (!opt.correct && currentSaved.chosenId === opt.id && !currentSaved.correct) {
                        outline = "1px solid rgba(239,68,68,0.85)";
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={locked}
                        onClick={() => setSelectedId(opt.id)}
                        style={{
                          textAlign: "left",
                          padding: "12px 14px",
                          borderRadius: 14,
                          border: outline,
                          background: isSelected ? selectedBg : baseBg,
                          color: t.text,
                          cursor: locked ? "not-allowed" : "pointer",
                          fontWeight: 900,
                        }}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>

                {/* Lien règles */}
                <div style={{ marginTop: 10, textAlign: "center" }}>
                  <button
                    onClick={() => setRulesOpen(true)}
                    style={{ ...secondary, padding: "8px 12px", borderRadius: 999, fontSize: 12, fontWeight: 900 }}
                    type="button"
                  >
                    Revoir les règles
                  </button>
                </div>
              </div>

              {/* Bouton Vérifier */}
              {selectedId && !showFeedback && !verifiedCurrent && (
                <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
                  <button style={primary} onClick={verify} type="button">
                    Vérifier
                  </button>
                </div>
              )}

              {/* Feedback + navigation */}
              {showFeedback && q && (
                <div
                  style={{
                    marginTop: 14,
                    padding: 12,
                    borderRadius: 12,
                    border: "1px solid " + t.pillBorder,
                    background: currentSaved?.correct
                      ? theme === "dark"
                        ? "rgba(34,197,94,0.25)"
                        : "rgba(34,197,94,0.18)"
                      : theme === "dark"
                        ? "rgba(239,68,68,0.25)"
                        : "rgba(239,68,68,0.18)",
                  }}
                >
                  <div style={{ display: "flex", gap: 10, marginBottom: 10, flexWrap: "wrap", justifyContent: "center" }}>
                    <button style={primary} onClick={goHomeFromQuiz} type="button">
                      Accueil
                    </button>
                    <button style={primary} onClick={next} type="button">
                      {isLast ? "Terminer" : "Suivant"}
                    </button>
                  </div>

                  {currentSaved?.correct ? (
                    <div style={{ fontWeight: 900, fontSize: 16, textAlign: "center" }}>Bravo !</div>
                  ) : (
                    <div style={{ fontWeight: 900, fontSize: 16, textAlign: "center" }}>Attention !</div>
                  )}

                  <div style={{ marginTop: 6, color: t.muted, textAlign: "center" }}>
                    <em>{feedbackText}</em>
                  </div>

                  {!currentSaved?.correct && (
                    <div style={{ marginTop: 8, color: t.muted, textAlign: "center" }}>
                      Réponse correcte : <strong style={{ color: "#16a34a" }}>{currentSaved?.correctText || "—"}</strong>
                    </div>
                  )}

                  <div style={{ marginTop: 8, color: t.muted, textAlign: "center" }}>
                    Ta réponse :{" "}
                    <strong style={{ color: currentSaved?.correct ? "#16a34a" : "#dc2626" }}>{currentSaved?.chosenText ?? "—"}</strong>
                  </div>
                </div>
              )}

              {/* Modal règles */}
              {rulesOpen && (
                <div
                  role="dialog"
                  aria-modal="true"
                  onClick={() => setRulesOpen(false)}
                  style={{
                    position: "fixed",
                    inset: 0,
                    background: "rgba(0,0,0,0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 16,
                    zIndex: 50,
                  }}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      width: "min(720px, 100%)",
                      borderRadius: 18,
                      border: "1px solid " + t.cardBorder,
                      background: t.cardBg,
                      boxShadow: t.shadow,
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      padding: 18,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center" }}>
                      <div style={{ fontWeight: 900, fontSize: 18 }}>Règles</div>
                      <button type="button" onClick={() => setRulesOpen(false)} style={{ ...secondary, padding: "8px 12px" }}>
                        Fermer
                      </button>
                    </div>

                    <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                      <RuleCard theme={theme} t={t}>
                        <strong>aussi</strong> + adjectif/adverbe + <strong>que</strong>
                      </RuleCard>
                      <RuleCard theme={theme} t={t}>
                        <strong>autant de</strong> + nom + <strong>que</strong>
                      </RuleCard>
                      <RuleCard theme={theme} t={t}>
                        verbe + <strong>autant</strong> + ... + <strong>que</strong>
                      </RuleCard>
                      <RuleCard theme={theme} t={t}>
                        <strong>le/la/les même(s)</strong> + nom + <strong>que</strong> (identité)
                      </RuleCard>
                      <RuleCard theme={theme} t={t}>
                        <strong>pareil(le)</strong> = identique (accord)
                      </RuleCard>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* RESULTS */}
          {screen === "results" && (
            <div style={cardStyle}>
              <h2 style={{ margin: 0, fontSize: 22 }}>🏆 Résultats</h2>
              <p style={{ margin: "8px 0 0", color: t.muted }}>
                Score final : <strong>{score}</strong> / {quizQuestions.length} — XP total : <strong>⚡ {xp}</strong>
              </p>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                <button style={primary} onClick={() => setReviewOpen((v) => !v)} type="button">
                  {reviewOpen ? "Fermer la révision" : "Revoir mes réponses"}
                </button>
                <button style={secondary} onClick={resetGame} type="button">
                  🔄 Recommencer
                </button>
              </div>

              {reviewOpen && (
                <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
                  {quizQuestions.map((qq, i) => {
                    const a = answersById[qq.id];
                    const correctOpt = qq.options.find((o) => o.correct);
                    const correctText = correctOpt ? correctOpt.text : "";
                    const isCorrect = Boolean(a?.correct);

                    const bgOk = theme === "dark" ? "rgba(34,197,94,0.14)" : "rgba(34,197,94,0.10)";
                    const bgBad = theme === "dark" ? "rgba(239,68,68,0.18)" : "rgba(239,68,68,0.12)";
                    const borderOk = theme === "dark" ? "rgba(34,197,94,0.55)" : "#16a34a";
                    const borderBad = theme === "dark" ? "rgba(239,68,68,0.55)" : "#dc2626";

                    return (
                      <div
                        key={qq.id}
                        style={{
                          border: "1px solid " + (isCorrect ? borderOk : borderBad),
                          borderRadius: 12,
                          padding: 12,
                          background: isCorrect ? bgOk : bgBad,
                        }}
                      >
                        <div style={{ fontWeight: 900 }}>
                          {i + 1}. <span style={{ color: t.muted, fontWeight: 800 }}>({qq.type})</span>
                        </div>

                        <div style={{ marginTop: 6, fontWeight: 900 }}>{qq.sentence}</div>

                        <div style={{ marginTop: 8, color: t.muted }}>
                          Ta réponse :{" "}
                          <strong style={{ color: isCorrect ? "#16a34a" : "#dc2626" }}>{a?.chosenText ?? "—"}</strong>
                        </div>

                        <div style={{ marginTop: 4, color: t.muted }}>
                          Réponse correcte : <strong style={{ color: "#16a34a" }}>{correctText || "—"}</strong>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div style={{ marginTop: 14, textAlign: "center", color: t.muted, fontSize: 12 }}>© Felipe VL - Produit Grammaire FLE</div>
        </div>
      </div>
    </>
  );
}

function RuleCard({ theme, t, children }) {
  return (
    <div
      style={{
        background: theme === "dark" ? "rgba(30,41,59,0.55)" : "rgba(249,250,251,0.9)",
        border: "1px solid " + t.pillBorder,
        borderRadius: 12,
        padding: 12,
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}

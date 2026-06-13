import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  {
    id: "overview",
    emoji: "🔢",
    title: "Tooth Numbering Systems — Overview",
    color: "#E94F7C",
    notes: [
      {
        heading: "Why Tooth Numbering Matters",
        points: [
          "Dentist gives instructions using tooth numbers — you MUST know which tooth they mean",
          "Example: 'Arrange instruments for five seven' — you need to know which forceps, which injection, what syringe to pick",
          "Without knowing the numbering system, you cannot assist the dentist effectively",
          "3 systems are used: Universal, FDI (Two-Digit), and Palmer Zsigmondy",
          "All teeth are numbered always from the PATIENT'S perspective — not yours — patient's right is YOUR left when facing them",
        ],
      },
      {
        heading: "The 3 Systems at a Glance",
        points: [
          "Universal — numbers 1–32 (permanent) or letters A–T (primary); used worldwide, especially USA",
          "FDI (Federation Dentaire Internationale) — two-digit system; most used in Gulf countries",
          "Palmer Zsigmondy — uses bracket symbols + numbers/letters; primarily used in the UK",
          "⭐ EXAM: Know all three systems and be able to convert between them",
          "Direction rule for ALL systems: always go clockwise — upper right → upper left → lower left → lower right",
        ],
      },
    ],
    exam: [
      "3 numbering systems: Universal, FDI, Palmer Zsigmondy",
      "Always use PATIENT'S right and left — not yours",
      "Numbering always moves in a clockwise direction",
      "4 quadrants: Q1 = upper right, Q2 = upper left, Q3 = lower left, Q4 = lower right",
    ],
  },
  {
    id: "universal",
    emoji: "1️⃣",
    title: "Universal Numbering System",
    color: "#4A90D9",
    notes: [
      {
        heading: "History",
        points: [
          "First suggested by Parriedt in 1882; officially adopted by ADA in 1975",
          "Endorsed by the American Society of Forensic Odontology",
          "Used worldwide — especially in the USA",
        ],
      },
      {
        heading: "Primary Teeth (Children) — Letters A to T",
        points: [
          "Primary dentition has 20 teeth — uses 20 letters: A through T",
          "Starts at patient's upper right second molar = A",
          "Goes across the upper arch (maxillary) → ends at patient's upper left second molar = J",
          "Drops down to patient's lower left second molar = K",
          "Continues across mandibular arch → ends at patient's lower right second molar = T",
          "Upper arch (maxillary): A B C D E | F G H I J (right to left)",
          "→ A = maxillary right 2nd molar, B = 1st molar, C = canine, D = lateral incisor, E = central incisor",
          "→ F = upper left central, G = lateral, H = canine, I = 1st molar, J = 2nd molar",
          "Lower arch (mandibular): K L M N O | P Q R S T (left to right)",
          "⭐ EXAM: Universal Primary starts A (upper right 2nd molar) ends T (lower right 2nd molar)",
        ],
      },
      {
        heading: "Permanent Teeth (Adults) — Numbers 1 to 32",
        points: [
          "Permanent dentition has 32 teeth — numbered 1 to 32",
          "Starts at patient's upper right third molar = 1",
          "Goes across the maxillary arch → reaches upper left third molar = 16",
          "Drops down to patient's lower left third molar = 17",
          "Continues across mandibular arch → ends at patient's lower right third molar = 32",
          "Upper right quadrant: 1(3rd molar) → 2 → 3 → 4 → 5 → 6(canine) → 7 → 8(central) →",
          "Upper left quadrant: → 9(central) → 10 → 11(canine) → 12 → 13 → 14 → 15 → 16(3rd molar)",
          "Lower left: 17(3rd molar) → 18 → 19 → 20 → 21(canine) → 22 → 23(central) →",
          "Lower right: → 24(central) → 25 → 26(canine) → 27 → 28 → 29 → 30 → 31 → 32(3rd molar)",
          "⭐ EXAM: Universal Permanent starts 1 (upper right 3rd molar) ends 32 (lower right 3rd molar)",
          "Example: tooth #8 = upper right central incisor; tooth #9 = upper left central incisor",
        ],
      },
    ],
    exam: [
      "Universal Primary: A (upper right 2nd molar) → J (upper left 2nd molar) → K (lower left 2nd molar) → T (lower right 2nd molar)",
      "Universal Permanent: 1 (upper right 3rd molar) → 16 (upper left 3rd molar) → 17 (lower left 3rd molar) → 32 (lower right 3rd molar)",
      "Primary uses LETTERS (A–T) | Permanent uses NUMBERS (1–32)",
      "#8 = upper right central incisor | #9 = upper left central incisor",
      "Always clockwise direction",
    ],
  },
  {
    id: "fdi",
    emoji: "2️⃣",
    title: "FDI System (Two-Digit System)",
    color: "#00B894",
    notes: [
      {
        heading: "Overview",
        points: [
          "Full name: Fédération Dentaire Internationale (FDI World Dental Federation) notation system",
          "Uses a TWO-digit code — first digit = quadrant number, second digit = tooth position",
          "Read as individual digits — NOT as a single number (e.g. say 'one one' NOT 'eleven')",
          "Most commonly used system in Gulf countries (UAE, Saudi, Qatar etc.)",
        ],
      },
      {
        heading: "Permanent Teeth (Adults) — Quadrants 1 to 4",
        points: [
          "Quadrant 1 = Upper Right (maxillary right)",
          "Quadrant 2 = Upper Left (maxillary left)",
          "Quadrant 3 = Lower Left (mandibular left)",
          "Quadrant 4 = Lower Right (mandibular right)",
          "Tooth position (second digit): Central incisor=1, Lateral incisor=2, Canine=3, 1st Premolar=4, 2nd Premolar=5, 1st Molar=6, 2nd Molar=7, 3rd Molar=8",
          "Example: '2 1' = quadrant 2 (upper left), tooth 1 (central incisor) = upper left central incisor",
          "Example: '4 6' = quadrant 4 (lower right), tooth 6 (1st molar) = lower right first molar",
          "⭐ EXAM: '21' = permanent left upper central incisor (most common example in exams)",
        ],
      },
      {
        heading: "Primary / Deciduous Teeth (Children) — Quadrants 5 to 8",
        points: [
          "In primary teeth, quadrant numbers are 5, 6, 7, 8 instead of 1, 2, 3, 4",
          "Quadrant 5 = Upper Right (primary) | Quadrant 6 = Upper Left (primary)",
          "Quadrant 7 = Lower Left (primary) | Quadrant 8 = Lower Right (primary)",
          "Tooth positions in primary (no premolars): Central incisor=1, Lateral incisor=2, Canine=3, 1st Molar=4, 2nd Molar=5",
          "Example: '6 4' = quadrant 6 (upper left primary), tooth 4 (1st molar) = upper left primary first molar",
          "Example: '8 2' = quadrant 8 (lower right primary), tooth 2 (lateral incisor) = lower right primary lateral incisor",
          "⭐ EXAM: '82' = deciduous right lower lateral incisor",
          "Note: Primary teeth have NO premolars — so teeth are numbered 1–5 only (not 1–8)",
        ],
      },
    ],
    exam: [
      "FDI = two-digit system: 1st digit = quadrant, 2nd digit = tooth position",
      "Permanent quadrants: 1=upper right, 2=upper left, 3=lower left, 4=lower right",
      "Primary quadrants: 5=upper right, 6=upper left, 7=lower left, 8=lower right",
      "⭐ '21' = permanent left upper central incisor",
      "⭐ '82' = deciduous right lower lateral incisor",
      "Primary: teeth numbered 1–5 (no premolars) | Permanent: 1–8",
      "Read as individual digits — say 'two one' not 'twenty-one'",
      "Permanent tooth order: 1=central, 2=lateral, 3=canine, 4=1st PM, 5=2nd PM, 6=1st molar, 7=2nd molar, 8=3rd molar",
    ],
  },
  {
    id: "palmer",
    emoji: "3️⃣",
    title: "Palmer Zsigmondy System",
    color: "#7B61FF",
    notes: [
      {
        heading: "Overview",
        points: [
          "Also called Palmer notation or Zsigmondy system",
          "Primarily used in the United Kingdom",
          "Uses bracket/angle symbols to indicate which quadrant + a number or letter for the tooth",
          "You must DRAW the quadrant symbol — it cannot just be spoken like FDI",
          "Dentist will say 'upper left D' and you draw the upper left bracket symbol with D inside it",
        ],
      },
      {
        heading: "Quadrant Bracket Symbols",
        points: [
          "Right upper (maxillary) quadrant = ⌐ (reversed/flipped L opening to the right)",
          "Left upper (maxillary) quadrant = ¬ (normal L opening to the left)",
          "Left lower (mandibular) quadrant = L (normal L flipped downward opening to the left)",
          "Right lower (mandibular) quadrant = Γ (reversed L flipped downward opening to the right)",
          "Think of it as: the symbol 'frames' the tooth from that quadrant's direction",
          "The tooth number or letter is written INSIDE or adjacent to the symbol",
        ],
      },
      {
        heading: "Permanent Teeth — Numbers 1 to 8 per quadrant",
        points: [
          "Same tooth position numbering as FDI second digit: 1=central incisor, 2=lateral, 3=canine, 4=1st premolar, 5=2nd premolar, 6=1st molar, 7=2nd molar, 8=3rd molar",
          "Example: the number '1' inside the right upper bracket symbol = permanent right upper central incisor",
          "Example: '6' inside the lower right bracket = permanent lower right first molar",
        ],
      },
      {
        heading: "Primary Teeth — Letters A to E per quadrant",
        points: [
          "Primary (deciduous) teeth: Central incisor=A, Lateral incisor=B, Canine=C, 1st Molar=D, 2nd Molar=E",
          "Example: 'D' inside the upper left bracket symbol = upper left primary first molar",
          "Example: 'B' inside the lower right bracket = lower right primary lateral incisor (same as FDI 82)",
          "⭐ EXAM: Palmer primary uses A–E | Palmer permanent uses 1–8",
        ],
      },
    ],
    exam: [
      "Palmer = bracket/angle symbol + number (permanent) or letter (primary)",
      "Primary: A=central, B=lateral, C=canine, D=1st molar, E=2nd molar",
      "Permanent: 1=central, 2=lateral, 3=canine, 4=1st PM, 5=2nd PM, 6=1st molar, 7=2nd molar, 8=3rd molar",
      "Primarily used in the United Kingdom",
      "You must DRAW the quadrant symbol — cannot just speak it",
      "Upper right = ⌐ | Upper left = ¬ | Lower left = L | Lower right = Γ",
    ],
  },
  {
    id: "surfaces",
    emoji: "🦷",
    title: "Tooth Surfaces",
    color: "#F39C12",
    notes: [
      {
        heading: "Overview",
        points: [
          "All teeth have FIVE surfaces on the crown portion — each has a specific name",
          "Surface names differ slightly between anterior (front) teeth and posterior (back) teeth",
          "Anterior teeth = incisors + canines | Posterior teeth = premolars + molars",
          "⭐ EXAM: Know all 5 surfaces and whether it is anterior or posterior — MCQs test these heavily",
        ],
      },
      {
        heading: "Anterior Teeth Surfaces (Incisors & Canines)",
        points: [
          "Mesial — the surface toward the midline (closer to the centre of the mouth)",
          "Distal — the surface away from the midline (toward the back of the mouth)",
          "Labial / Facial — the 'outside' surface; the one you can see; faces toward the lips",
          "Lingual (lower teeth) / Palatal (upper teeth) — the 'inside' surface; toward the tongue (mandibular) or palate (maxillary)",
          "Incisal edge — the biting/cutting edge at the top of the tooth; the thin sharp edge on incisors and canines",
          "Proximal — collective term for the mesial AND distal surfaces together (the sides that contact adjacent teeth)",
          "⭐ KEY RULE: Upper anterior inside surface = PALATAL | Lower anterior inside surface = LINGUAL",
        ],
      },
      {
        heading: "Posterior Teeth Surfaces (Premolars & Molars)",
        points: [
          "Mesial — surface toward the midline",
          "Distal — surface away from the midline",
          "Buccal / Facial — the 'outside' surface; faces toward the cheek (called BUCCAL not labial in posterior teeth)",
          "Lingual (lower) / Palatal (upper) — the inside surface toward tongue or palate",
          "Occlusal — the flat chewing/biting surface (TABLE-shaped); replaces the incisal edge in posterior teeth",
          "Proximal — collective term for mesial and distal surfaces",
          "⭐ KEY DIFFERENCE: Anterior = Incisal EDGE | Posterior = Occlusal SURFACE",
          "⭐ KEY DIFFERENCE: Anterior outside = LABIAL | Posterior outside = BUCCAL",
          "From premolar onwards it is posterior; canine and incisors are anterior",
        ],
      },
    ],
    exam: [
      "Mesial = toward midline | Distal = away from midline",
      "Anterior outside surface = Labial (Facial) | Posterior outside surface = Buccal (Facial)",
      "Upper inside surface = Palatal | Lower inside surface = Lingual",
      "Anterior cutting edge = Incisal edge | Posterior chewing surface = Occlusal surface",
      "Proximal = mesial + distal surfaces combined",
      "⭐ Posterior teeth have Occlusal surface, NOT incisal edge",
      "⭐ Posterior outside surface = Buccal, NOT labial",
      "All teeth have 5 surfaces total on the crown",
    ],
  },
  {
    id: "anatomical",
    emoji: "🔬",
    title: "Anatomical Structures of the Tooth",
    color: "#E17055",
    notes: [
      {
        heading: "On the Occlusal Surface (Posterior Teeth)",
        points: [
          "Developmental Groove — a groove formed by the uniting of lobes during development of the crown; also called a fissure",
          "Fissure — a developmental groove with an imperfect union where lobes come together; decay (caries) often initiates in the fissure",
          "Fossa — a shallow rounded or angular depression on the surface of the tooth (like a valley/bowl)",
          "Pit — the specific point where grooves come together or fissures cross; decay OFTEN BEGINS in the pit",
          "⭐ 90% of caries start from pits and fissures — food and bacteria accumulate there and brush bristles cannot clean them properly",
          "⭐ EXAM: Know the definitions of groove, fissure, fossa, and pit — MCQs give definition and ask for the term",
        ],
      },
      {
        heading: "Cusp and Ridge Structures",
        points: [
          "Cusp — a pointed or rounded mound (peak) on the crown of the tooth; like a mountain peak",
          "Cusp tip — the very sharpest/highest point of the cusp",
          "Cusp ridge — the inclined plane that falls from the cusp tip into the developmental groove or fissure",
          "Marginal ridge — elevated areas of enamel that form the mesial and distal BORDERS of the occlusal surface (posterior) or lingual surface (anterior)",
          "→ They act like a border or wall on either side of the occlusal table",
          "Cingulum — a convex (bulging) area on the LINGUAL surface of ANTERIOR teeth near the gingiva",
          "→ Found only on anterior teeth — it is a bulge on the back surface near the gum",
          "Furcation — the dividing point of a multi-rooted tooth (where one root splits into two or more)",
        ],
      },
    ],
    exam: [
      "Developmental groove = groove from uniting of lobes = also called a fissure",
      "Fossa = shallow rounded depression on tooth surface",
      "Pit = where grooves meet/fissures cross — decay BEGINS here",
      "⭐ 90% of caries start from pits and fissures",
      "Cusp = mound/peak on crown | Cusp tip = very top of the peak",
      "Marginal ridge = elevated enamel borders on mesial and distal of occlusal table",
      "Cingulum = bulge on lingual surface of ANTERIOR teeth near gingiva",
      "Furcation = dividing point of a multi-rooted tooth",
      "⭐ MCQ format: Definition given → identify the term (especially groove/fissure/pit/fossa)",
    ],
  },
  {
    id: "quadrant-guide",
    emoji: "📐",
    title: "Quick Quadrant Reference Guide",
    color: "#6C5CE7",
    notes: [
      {
        heading: "Quadrant Numbers Across All 3 Systems",
        points: [
          "Upper Right quadrant: FDI Permanent = 1 | FDI Primary = 5 | Palmer symbol = ⌐",
          "Upper Left quadrant: FDI Permanent = 2 | FDI Primary = 6 | Palmer symbol = ¬",
          "Lower Left quadrant: FDI Permanent = 3 | FDI Primary = 7 | Palmer symbol = L (down-left)",
          "Lower Right quadrant: FDI Permanent = 4 | FDI Primary = 8 | Palmer symbol = Γ (down-right)",
          "Universal Permanent: Q1 = teeth 1–8 | Q2 = 9–16 | Q3 = 17–24 | Q4 = 25–32",
          "Universal Primary: Q1 = A–E | Q2 = F–J | Q3 = K–O | Q4 = P–T",
        ],
      },
      {
        heading: "Tooth Position Numbers (FDI & Palmer — Permanent)",
        points: [
          "1 = Central incisor",
          "2 = Lateral incisor",
          "3 = Canine (cuspid)",
          "4 = First premolar (bicuspid)",
          "5 = Second premolar (bicuspid)",
          "6 = First molar",
          "7 = Second molar",
          "8 = Third molar (wisdom tooth)",
          "Primary teeth: A/1=central, B/2=lateral, C/3=canine, D/4=1st molar, E/5=2nd molar (no premolars in primary!)",
        ],
      },
      {
        heading: "Cross-System Conversion Examples",
        points: [
          "Upper left primary first molar → FDI: 64 | Palmer: D in upper-left bracket | Universal: I",
          "Lower right permanent lateral incisor → FDI: 42 | Palmer: 2 in lower-right bracket | Universal: 29",
          "Upper right permanent central incisor → FDI: 11 | Palmer: 1 in upper-right bracket | Universal: 8",
          "Lower left permanent canine → FDI: 33 | Universal: 22",
          "⭐ PRACTICE: Draw the Palmer bracket and fill in the tooth for each of these",
        ],
      },
    ],
    exam: [
      "FDI Permanent: 1=UR, 2=UL, 3=LL, 4=LR | FDI Primary: 5=UR, 6=UL, 7=LL, 8=LR",
      "Universal Permanent: 1–8 in upper right, 9–16 upper left, 17–24 lower left, 25–32 lower right",
      "Tooth position 1=central, 2=lateral, 3=canine, 4=1st PM, 5=2nd PM, 6=1st molar, 7=2nd molar, 8=3rd molar",
      "Primary: A or 1=central, B or 2=lateral, C or 3=canine, D or 4=1st molar, E or 5=2nd molar",
      "NO premolars in primary teeth",
      "⭐ Exam will give a tooth and ask you to identify it in all 3 systems",
    ],
  },
];

export default function ToothNumbering() {
  const [active, setActive] = useState(null);
  const [examOnly, setExamOnly] = useState(false);
  const [showQuick, setShowQuick] = useState(false);

  const quickFire = [
    ["3 tooth numbering systems", "Universal, FDI, Palmer Zsigmondy"],
    ["Left/right is always from", "PATIENT'S perspective — not yours"],
    ["Numbering direction in ALL systems", "Clockwise — upper right → upper left → lower left → lower right"],
    ["Universal Primary uses", "Letters A to T (20 teeth)"],
    ["Universal Primary starts at", "A = upper right second molar"],
    ["Universal Primary ends at", "T = lower right second molar"],
    ["Universal Permanent uses", "Numbers 1 to 32"],
    ["Universal Permanent starts at", "1 = upper right third molar"],
    ["Universal Permanent ends at", "32 = lower right third molar"],
    ["Tooth #8 (Universal) =", "Upper right central incisor"],
    ["Tooth #9 (Universal) =", "Upper left central incisor"],
    ["FDI = ", "Two-digit system: 1st digit = quadrant, 2nd digit = tooth"],
    ["FDI Permanent quadrants", "1=UR, 2=UL, 3=LL, 4=LR"],
    ["FDI Primary quadrants", "5=UR, 6=UL, 7=LL, 8=LR"],
    ["FDI '21' = ", "Permanent left upper central incisor"],
    ["FDI '82' = ", "Deciduous right lower lateral incisor"],
    ["FDI '64' = ", "Primary upper left first molar"],
    ["Read FDI as", "Individual digits — 'two one' NOT 'twenty-one'"],
    ["Palmer system used mainly in", "United Kingdom"],
    ["Palmer Primary uses", "Letters A to E per quadrant"],
    ["Palmer Permanent uses", "Numbers 1 to 8 per quadrant"],
    ["Palmer A = ", "Central incisor | B=lateral | C=canine | D=1st molar | E=2nd molar"],
    ["5 tooth surfaces total on", "The crown portion"],
    ["Mesial = ", "Surface toward the midline"],
    ["Distal = ", "Surface away from the midline"],
    ["Anterior outside surface = ", "Labial (Facial)"],
    ["Posterior outside surface = ", "Buccal (Facial)"],
    ["Upper inside surface = ", "Palatal"],
    ["Lower inside surface = ", "Lingual"],
    ["Anterior cutting edge = ", "Incisal edge"],
    ["Posterior chewing surface = ", "Occlusal surface"],
    ["Proximal surfaces = ", "Mesial + Distal surfaces combined"],
    ["Developmental groove also called", "Fissure"],
    ["Fossa = ", "Shallow rounded/angular depression on tooth surface"],
    ["Pit = ", "Where grooves/fissures meet — where caries BEGINS"],
    ["90% of caries start from", "Pits and fissures"],
    ["Cusp = ", "Pointed/rounded mound (peak) on the crown"],
    ["Marginal ridge = ", "Elevated enamel forming mesial/distal borders of occlusal table"],
    ["Cingulum found on", "Lingual surface of ANTERIOR teeth near gingiva"],
    ["Furcation = ", "Dividing point of a multi-rooted tooth"],
    ["Premolars present in primary teeth?", "NO — primary only has molars, canine, incisors"],
    ["From which tooth is it 'posterior'?", "From premolars onwards (canine and incisors = anterior)"],
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0a0a14 0%, #12101e 50%, #0a1410 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#f0f0f0",
      padding: "24px 16px 60px",
    }}>
      {/* Header */}
      <div style={{ maxWidth: 900, margin: "0 auto", paddingBottom: "20px" }}>
        <Link to="/" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          color: "#888", textDecoration: "none", fontSize: 14, fontWeight: 500,
          padding: "8px 16px", borderRadius: 30, background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)", transition: "all 0.2s"
        }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#444", marginBottom: 6 }}>
          The Gulfie Dentist · Dr. Mayakha Mariam
        </div>
        <h1 style={{
          fontSize: "clamp(20px, 5vw, 32px)", fontWeight: 900, margin: "0 0 4px",
          background: "linear-gradient(90deg, #f7971e, #ffd200)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.2,
        }}>
          Tooth Numbering, Surfaces & Charting
        </h1>
        <div style={{ fontSize: 13, color: "#777", marginBottom: 4 }}>
          Universal · FDI · Palmer Zsigmondy · Tooth Surfaces · Anatomical Structures
        </div>
        <div style={{ display: "inline-block", background: "rgba(0,184,148,0.15)", border: "1px solid rgba(0,184,148,0.3)",
          borderRadius: 20, padding: "4px 14px", fontSize: 11, color: "#00b894", marginBottom: 18 }}>
          ✓ Built from full transcript + 27-slide PDF
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setExamOnly(!examOnly)} style={{
            padding: "9px 22px", borderRadius: 30, border: "none", cursor: "pointer",
            fontWeight: 700, fontSize: 13,
            background: examOnly ? "linear-gradient(135deg, #f7971e, #ffd200)" : "rgba(255,255,255,0.08)",
            color: examOnly ? "#1a1a1a" : "#fff", transition: "all 0.25s",
          }}>
            {examOnly ? "⭐ Exam Points Only" : "📚 Full Detailed Notes"}
          </button>
          <button onClick={() => setShowQuick(!showQuick)} style={{
            padding: "9px 22px", borderRadius: 30, border: "none", cursor: "pointer",
            fontWeight: 700, fontSize: 13,
            background: showQuick ? "linear-gradient(135deg, #f7971e, #ffd200)" : "rgba(255,255,255,0.08)",
            color: showQuick ? "#1a1a1a" : "#fff", transition: "all 0.25s",
          }}>
            ⚡ Quick Fire ({quickFire.length})
          </button>
          <button onClick={() => setActive(null)} style={{
            padding: "9px 16px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.1)",
            cursor: "pointer", fontWeight: 600, fontSize: 12,
            background: "transparent", color: "#666",
          }}>
            ✕ Collapse All
          </button>
        </div>
      </div>

      {/* Quick Fire */}
      {showQuick && (
        <div style={{
          maxWidth: 900, margin: "0 auto 28px",
          background: "rgba(247,151,30,0.05)", border: "1px solid rgba(247,151,30,0.18)",
          borderRadius: 16, padding: "20px",
        }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase",
            color: "#ffd200", marginBottom: 14 }}>⚡ Quick Fire — {quickFire.length} Facts</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 8 }}>
            {quickFire.map(([q, a], i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 12px",
                borderLeft: "3px solid rgba(247,151,30,0.35)",
              }}>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 4, lineHeight: 1.4 }}>{q}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#ffd200", lineHeight: 1.4 }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section Cards */}
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
        {sections.map((sec) => {
          const isOpen = active === sec.id;
          return (
            <div key={sec.id} style={{
              background: isOpen ? `linear-gradient(135deg, ${sec.color}12, ${sec.color}06)` : "rgba(255,255,255,0.03)",
              border: `1px solid ${isOpen ? sec.color + "44" : "rgba(255,255,255,0.07)"}`,
              borderRadius: 14, overflow: "hidden", transition: "all 0.2s",
              boxShadow: isOpen ? `0 4px 30px ${sec.color}18` : "none",
            }}>
              <div onClick={() => setActive(isOpen ? null : sec.id)} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "16px 20px", cursor: "pointer",
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 12, fontSize: 22,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: `${sec.color}20`, flexShrink: 0,
                }}>{sec.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#fff" }}>{sec.title}</div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 2 }}>
                    {sec.notes.reduce((a, b) => a + b.points.length, 0)} detailed notes · {sec.exam.length} exam points
                  </div>
                </div>
                <div style={{ color: sec.color, fontSize: 20, transition: "transform 0.2s",
                  transform: isOpen ? "rotate(180deg)" : "none", flexShrink: 0 }}>▾</div>
              </div>

              {isOpen && (
                <div style={{ padding: "0 20px 20px" }}>
                  {!examOnly && (
                    <div style={{ marginBottom: 16 }}>
                      {sec.notes.map((group, gi) => (
                        <div key={gi} style={{ marginBottom: 16 }}>
                          <div style={{
                            fontSize: 11, fontWeight: 800, textTransform: "uppercase",
                            letterSpacing: 2, color: sec.color, marginBottom: 8,
                            paddingBottom: 6, borderBottom: `1px solid ${sec.color}25`,
                          }}>{group.heading}</div>
                          {group.points.map((p, pi) => (
                            <div key={pi} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                              <div style={{
                                width: 6, height: 6, borderRadius: "50%",
                                background: p.startsWith("⭐") ? "#ffd200" : sec.color,
                                marginTop: 7, flexShrink: 0,
                              }} />
                              <div style={{
                                fontSize: 13.5, lineHeight: 1.7,
                                color: p.startsWith("⭐") ? "#ffe97a"
                                  : p.startsWith("Example:") ? "#aaddff"
                                  : p.startsWith("→") ? "#d0b8ff"
                                  : "#ddd",
                                fontStyle: p.startsWith("Example:") ? "italic" : "normal",
                              }}>{p}</div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{
                    background: "rgba(255,210,0,0.06)", border: "1px solid rgba(255,210,0,0.2)",
                    borderRadius: 12, padding: "14px 16px",
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase",
                      letterSpacing: 2, color: "#ffd200", marginBottom: 10 }}>⭐ Exam Focus Points</div>
                    {sec.exam.map((e, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
                        <div style={{ color: "#ffd200", fontSize: 12, marginTop: 3, flexShrink: 0 }}>→</div>
                        <div style={{ fontSize: 13, lineHeight: 1.6, color: "#ffe97a" }}>{e}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Grid */}
      <div style={{
        maxWidth: 900, margin: "24px auto 0",
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14, padding: "18px 20px",
      }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase",
          color: "#888", marginBottom: 14 }}>📌 All Topics at a Glance</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 8 }}>
          {[
            ["🔢", "Overview", "#E94F7C", "3 systems · Clockwise · Patient's L/R"],
            ["1️⃣", "Universal System", "#4A90D9", "Primary: A–T · Permanent: 1–32"],
            ["2️⃣", "FDI System", "#00B894", "2-digit · Q1–4 adult · Q5–8 child"],
            ["3️⃣", "Palmer Zsigmondy", "#7B61FF", "Bracket symbols · A–E child · 1–8 adult"],
            ["🦷", "Tooth Surfaces", "#F39C12", "5 surfaces · Mesial/Distal/Labial/Buccal"],
            ["🔬", "Anatomical Structures", "#E17055", "Groove · Fissure · Pit · Fossa · Cusp"],
            ["📐", "Quadrant Reference", "#6C5CE7", "Cross-system conversion guide"],
          ].map(([emoji, name, color, sub]) => (
            <div key={name} style={{
              background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "12px 14px",
              borderLeft: `3px solid ${color}`,
            }}>
              <div style={{ fontSize: 16, marginBottom: 4 }}>{emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: 11, color: "#666", lineHeight: 1.5 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 20, color: "#2a2a2a", fontSize: 11 }}>
        Detailed notes from full transcript + 27-slide PDF · Tooth Numbering, Surfaces & Charting
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  {
    id: "intro",
    emoji: "📋",
    title: "Introduction to Dental Charting",
    color: "#4A90D9",
    notes: [
      {
        heading: "What is Dental Charting?",
        points: [
          "Recording conditions present in the patient's oral cavity using symbols, numbers, and colours — this technique is called charting",
          "The dentist dictates findings (existing conditions, completed services, services to be done) and the dental assistant marks them on a tooth diagram",
          "Initial charting is done at the patient's very first examination",
          "The dental chart is used for billing purposes, diagnosis, and consultation",
          "Each chart has two areas: one for dental charting and one for recording treatment",
          "Every dentist may use a different system — you must be familiar with all three numbering systems",
        ],
      },
      {
        heading: "Two Types of Dental Charts",
        points: [
          "ANATOMICAL CHART — shows teeth in realistic tooth shape (crown + root or crown only). Most commonly used in exams.",
          "GEOMETRIC CHART — shows each tooth as a circle divided into 5 sections, each representing one surface of the tooth",
          "On geometric chart: centre = occlusal, top = buccal, bottom = lingual/palatal, left side = mesial, right side = distal",
          "Both chart types are used in Gulf hospitals — exam tests the anatomical representation most",
        ],
      },
      {
        heading: "Patient Orientation on Chart — CRITICAL",
        points: [
          "⭐ The chart is viewed as if you are looking INTO the patient's mouth from the front",
          "Patient's RIGHT side appears on the LEFT side of the page",
          "Patient's LEFT side appears on the RIGHT side of the page",
          "Upper arch (maxillary) = top rows | Lower arch (mandibular) = bottom rows",
          "Numbering always goes CLOCKWISE: upper right → upper left → lower left → lower right",
          "This is from the patient's perspective — never from your own perspective as you face them",
        ],
      },
      {
        heading: "Tooth Numbering Systems",
        points: [
          "Three systems in use — FDI most common in Gulf (UAE, Saudi, Qatar)",
          "UNIVERSAL: Primary = letters A–T | Permanent = numbers 1–32",
          "FDI (Two-digit): 1st digit = quadrant (1–4 permanent, 5–8 primary) | 2nd digit = tooth position",
          "PALMER: Bracket symbol indicates quadrant + number 1–8 (permanent) or letter A–E (primary)",
          "⭐ FDI '21' = permanent upper left central incisor | '82' = primary lower right lateral incisor",
        ],
      },
    ],
    exam: [
      "Charting = recording oral conditions using symbols, numbers & colours on a tooth diagram",
      "Dentist dictates → dental assistant marks on the chart",
      "Chart used for: billing, diagnosis, consultation",
      "⭐ Patient's RIGHT = LEFT side of page | Patient's LEFT = RIGHT side of page",
      "Anatomical chart = tooth-shaped | Geometric chart = circle divided into 5 surfaces",
      "FDI is most used in Gulf countries",
    ],
  },
  {
    id: "color",
    emoji: "🎨",
    title: "Colour Coding System",
    color: "#E94F7C",
    notes: [
      {
        heading: "Why Colour Coding?",
        points: [
          "Colour tells you the STATUS of any marking on the chart — is it a condition, old treatment, new treatment, or planned treatment?",
          "Without colour context, you cannot tell if a marking means 'already done' or 'needs to be done'",
          "Some charts are black and white — in that case you only interpret the symbol, not the colour",
          "⭐ For the exam: know what each colour represents",
        ],
      },
      {
        heading: "BLACK — Existing Conditions",
        points: [
          "Black = conditions ALREADY PRESENT on the patient's tooth when they arrive",
          "Examples: active caries (decay), fractures, missing teeth visible on examination",
          "These are problems found by the dentist that require treatment",
          "Example: MOD caries found on tooth #14 → marked black on those surfaces",
        ],
      },
      {
        heading: "LIGHT BLUE — Existing Treatment",
        points: [
          "Light blue = treatment already done BEFORE this visit — by a previous dentist",
          "Shows what is already present in the patient's mouth when they first come to you",
          "Example: patient comes in with an old amalgam filling from 5 years ago → light blue",
          "Example: existing implant on tooth #46 → marked light blue with implant symbol",
        ],
      },
      {
        heading: "DARK BLUE — Completed Treatment",
        points: [
          "Dark blue = treatment completed by YOUR dentist during current/recent appointments",
          "As planned treatments are finished, they are switched from red to dark blue",
          "Example: RCT completed today on tooth #19 → dark blue with RCT symbol",
          "This is how you track treatment progress across multiple appointments",
        ],
      },
      {
        heading: "RED — Treatment Planned",
        points: [
          "Red = treatment planned but NOT YET done",
          "Most common colour you will use — the dentist identifies what needs to be done and you mark it red",
          "Example: crown needed on tooth #3 → marked red with crown symbol",
          "Once treatment is completed, this switches to dark blue",
        ],
      },
    ],
    exam: [
      "BLACK = existing conditions (active caries, fractures found on exam)",
      "LIGHT BLUE = existing treatment done by previous dentist",
      "DARK BLUE = treatment completed by YOUR dentist recently",
      "RED = treatment planned / to be done",
      "⭐ Most common MCQ: which colour represents planned treatment? → RED",
      "Black & white charts → interpret symbol only, not colour",
    ],
  },
  {
    id: "caries",
    emoji: "🦷",
    title: "GV Black Caries Classification",
    color: "#00B894",
    notes: [
      {
        heading: "Overview",
        points: [
          "GV Black classified dental caries (cavities) into 6 classes based on their LOCATION on the tooth",
          "This classification is used worldwide and is essential for dental charting and treatment planning",
          "⭐ EXAM: Know each class by location — they give a description or image and ask which class",
          "Also know: cuspid = canine | bicuspid = premolar — these alternate terms appear in exam questions",
        ],
      },
      {
        heading: "Class I — Pits and Fissures",
        points: [
          "Location: pits and fissures on the OCCLUSAL surface of molars and premolars",
          "Also includes: lingual surface of anterior teeth (between cingulum and lingual surface)",
          "Most common class — 90% of all caries begin in pits and fissures",
          "Why: food and bacteria collect in pits; toothbrush bristles cannot clean them properly",
          "Applies to: molars, premolars, AND lingual of anteriors",
        ],
      },
      {
        heading: "Class II — Proximal of Posteriors",
        points: [
          "Location: proximal surfaces (mesial OR distal) of MOLARS and PREMOLARS only",
          "Posteriors only — NOT for anterior teeth",
          "Often detected on X-ray as a dark shadow between posterior teeth",
          "Example: distal caries of the second premolar visible on periapical X-ray",
        ],
      },
      {
        heading: "Class III — Proximal of Anteriors (No Incisal Edge)",
        points: [
          "Location: proximal surfaces of INCISORS and CANINES (cuspids) — incisal edge NOT involved",
          "Anteriors only — only the sides are affected, cutting edge is still intact",
          "Class 3 and 4 are BOTH anterior only",
          "Remember: Class 2 = posteriors | Class 3 & 4 = anteriors",
        ],
      },
      {
        heading: "Class IV — Proximal of Anteriors (WITH Incisal Edge)",
        points: [
          "Location: proximal surface of anterior teeth AND the incisal angle/edge is also involved",
          "Both the side AND the cutting edge are destroyed by caries",
          "Only difference from Class III: incisal edge IS involved here",
          "Anteriors only",
        ],
      },
      {
        heading: "Class V — Gingival One-Third",
        points: [
          "Location: gingival (cervical) one-third of the FACIAL or LINGUAL surfaces of any tooth",
          "Affects BOTH anteriors AND posteriors — this is what makes it different",
          "Near the gum line area (CEJ region)",
          "Example: dark erosion area near the gum on the outside of a molar = Class V",
        ],
      },
      {
        heading: "Class VI — Cusp Tips (Rare)",
        points: [
          "Location: the very TIPS of cusps of molars, premolars, and canines",
          "Rare — enamel at the peak of the cusp is worn away by caries",
          "Molars have multiple cusps, premolars have two, canines have one pointed cusp tip",
          "Class 1, 5, 6 = all teeth | Class 2 = posteriors only | Class 3 & 4 = anteriors only",
        ],
      },
      {
        heading: "MOD Cavity — Special Term",
        points: [
          "MOD = Mesio-Occluso-Distal — NOT a GV Black class, just a descriptive term",
          "Used when caries or preparation involves mesial + occlusal + distal surfaces of ONE posterior tooth",
          "The entire width of the posterior crown is involved",
          "Also know: MO = mesio-occlusal | DO = disto-occlusal | MID = mesio-inciso-distal (for anteriors)",
        ],
      },
    ],
    exam: [
      "Class I = pits & fissures → molars, premolars, lingual of anteriors",
      "Class II = proximal of POSTERIORS (molars & premolars) ONLY",
      "Class III = proximal of ANTERIORS — incisal edge NOT involved",
      "Class IV = proximal of ANTERIORS — incisal edge IS involved",
      "Class V = gingival one-third — BOTH anteriors & posteriors",
      "Class VI = cusp tips — molars, premolars, canines",
      "⭐ 90% of caries begin in pits and fissures",
      "MOD = mesio-occluso-distal — not a GV Black class, just a description",
      "Cuspid = canine | Bicuspid = premolar",
    ],
  },
  {
    id: "symbols",
    emoji: "✏️",
    title: "Charting Symbols",
    color: "#7B61FF",
    notes: [
      {
        heading: "How Symbols Work",
        points: [
          "Symbols are drawn ON the tooth diagram to represent specific conditions or treatments",
          "The colour of the symbol tells you the status (see colour coding section)",
          "Exam shows a diagram with symbols and asks: 'What does this marking indicate?'",
          "You must know both the symbol (what it looks like) and its meaning",
        ],
      },
      {
        heading: "Extraction & Missing Teeth",
        points: [
          "SINGLE diagonal line through tooth (/) = tooth TO BE EXTRACTED",
          "DOUBLE diagonal line = X shape through tooth = tooth is MISSING (already absent)",
          "Missing could be: previously extracted, congenitally missing, or any reason — tooth is simply not there",
          "Colour determines if planned (red) or already done (blue)",
        ],
      },
      {
        heading: "Crowns & Restorations",
        points: [
          "Crown = tooth outline with diagonal hatching lines = gold crown / porcelain crown (material specified separately)",
          "S = Pit and Fissure SEALANT — placed to seal off pits and fissures preventively",
          "SS = STAINLESS STEEL Crown — common in pediatric patients on primary molars",
          "Entire filled/shaded crown area = full crown coverage",
        ],
      },
      {
        heading: "Endodontic Symbols",
        points: [
          "Thin line running longitudinally through the root = ROOT CANAL TREATMENT (RCT) done or planned",
          "Darkened area at crown base + line through root = POST AND CORE + RCT",
          "Post and core is placed AFTER root canal treatment before the crown is placed",
          "Circle at the tip (apex) of the root = PERIAPICAL ABSCESS at that tooth",
        ],
      },
      {
        heading: "Prosthetic & Other Symbols",
        points: [
          "Connected outlined crowns with connector bar over missing tooth = FIXED BRIDGE",
          "Horizontal lines/hatching along the root = IMPLANT (artificial root replaced)",
          "Thin outline on labial surface of crown only = VENEER",
          "Two parallel vertical lines between two teeth = DIASTEMA (spacing/gap)",
          "Midline diastema = spacing between the two upper central incisors — most common",
        ],
      },
      {
        heading: "Other Conditions",
        points: [
          "Zigzag / jagged line on the crown = FRACTURE LINE",
          "Curved rotation arrow symbol = ROTATED TOOTH",
          "Entire tooth (crown + root) encircled with oval = IMPACTED TOOTH (under the bone)",
          "Arrow pointing mesially or distally = DRIFTING TOOTH (moving toward the gap)",
          "Red outline/border around an existing restoration = SECONDARY CARIES (new decay around old filling)",
        ],
      },
    ],
    exam: [
      "Single diagonal (/) = to be extracted | X = already missing",
      "S = sealant | SS = stainless steel crown",
      "Diagonal hatching on crown = crown (gold/porcelain)",
      "Circle at root apex = periapical abscess",
      "Zigzag on crown = fracture",
      "Rotation arrow = rotated tooth | Entire tooth encircled = impacted",
      "Horizontal lines on root = implant | Longitudinal line through root = RCT",
      "Two parallel lines between teeth = diastema",
      "Red border around old filling = secondary caries",
      "Connected outlined crowns = fixed bridge",
    ],
  },
  {
    id: "abbreviations",
    emoji: "🔤",
    title: "Surface Abbreviations",
    color: "#F39C12",
    notes: [
      {
        heading: "Why Abbreviations Matter",
        points: [
          "When a cavity or restoration involves multiple surfaces, abbreviations are used to describe exactly which surfaces",
          "The dentist will say 'MOD on tooth 14' — you must know this means mesial + occlusal + distal",
          "Posterior teeth use: O (occlusal) | Anterior teeth use: I (incisal) instead of O",
          "⭐ EXAM: They describe a combination and ask for the abbreviation, or vice versa",
        ],
      },
      {
        heading: "Single Surface Abbreviations",
        points: [
          "O = Occlusal (chewing surface of posterior teeth)",
          "B = Buccal (outer surface facing cheek — posterior teeth)",
          "L or Li = Lingual (inner surface facing tongue)",
          "M = Mesial (surface toward midline)",
          "D = Distal (surface away from midline)",
          "I = Incisal (cutting edge of anterior teeth — replaces O for anteriors)",
        ],
      },
      {
        heading: "Two-Surface Combinations",
        points: [
          "MO = Mesio-Occlusal (mesial + occlusal of a posterior tooth)",
          "DO = Disto-Occlusal (distal + occlusal of a posterior tooth)",
          "MB = Mesio-Buccal (mesial + buccal corner area)",
          "DB = Disto-Buccal (distal + buccal corner area)",
          "ML = Mesio-Lingual (mesial + lingual area)",
          "DL = Disto-Lingual (distal + lingual area)",
          "MI = Mesio-Incisal (mesial + incisal edge — anterior teeth only)",
          "DI = Disto-Incisal (distal + incisal edge — anterior teeth only)",
        ],
      },
      {
        heading: "Three-Surface Combinations",
        points: [
          "MOD = Mesio-Occluso-Distal — both proximal surfaces AND occlusal of a posterior tooth",
          "MID = Mesio-Inciso-Distal — both proximal surfaces AND incisal edge of an anterior tooth",
          "MOD is the most commonly asked abbreviation — think of it as the posterior equivalent of MID",
          "⭐ Key: if tooth is POSTERIOR → use O (occlusal) | if tooth is ANTERIOR → use I (incisal)",
        ],
      },
    ],
    exam: [
      "O = occlusal | B = buccal | L = lingual | M = mesial | D = distal | I = incisal",
      "MOD = mesio-occluso-distal (posteriors) | MID = mesio-inciso-distal (anteriors)",
      "MO = mesio-occlusal | DO = disto-occlusal",
      "DB = disto-buccal | MB = mesio-buccal | ML = mesio-lingual | DL = disto-lingual",
      "⭐ Posterior multi-surface uses O | Anterior multi-surface uses I",
      "Most common exam question: what does MOD stand for?",
    ],
  },
  {
    id: "diagram",
    emoji: "📐",
    title: "Reading Chart Diagrams",
    color: "#E17055",
    notes: [
      {
        heading: "Anatomical Diagram Layout",
        points: [
          "Upper arch shown at top with occlusal surfaces visible (looking down at the teeth)",
          "Lower arch shown at bottom with occlusal surfaces visible (looking up at the teeth)",
          "Each tooth shown twice: occlusal (top-down) view + side/longitudinal view",
          "The occlusal view shows the 5 surfaces as a flat shape; the longitudinal view shows crown + root",
          "Upper right quadrant teeth appear on the LEFT of the diagram (patient orientation)",
        ],
      },
      {
        heading: "Identifying Surfaces on the Diagram",
        points: [
          "For upper teeth: top of occlusal circle = buccal, bottom = palatal, sides = mesial/distal",
          "For lower teeth: top of occlusal circle = lingual, bottom = buccal — OPPOSITE to upper",
          "The side of the circle closer to the midline = MESIAL",
          "The side of the circle away from the midline = DISTAL",
          "⭐ EXAM: Upper and lower tooth diagrams are MIRROR images of each other — buccal/lingual flip",
        ],
      },
      {
        heading: "Step-by-Step: How to Read an Exam Question",
        points: [
          "Step 1: Identify which arch — is the marked tooth in the upper row or lower row?",
          "Step 2: Identify which side — is it on the left or right of the page? Remember: page left = patient right",
          "Step 3: Count from the midline — which tooth number is it?",
          "Step 4: Look at which surface of the tooth is marked — which part of the circle or crown is shaded?",
          "Step 5: Identify the symbol or colour — what condition or treatment does it represent?",
          "Practice: always re-check which quadrant first before identifying the tooth",
        ],
      },
      {
        heading: "Sample Diagram Interpretation (from lecture)",
        points: [
          "Single cross on tooth 1 → to be extracted",
          "Red marking on occlusal surface of tooth 2 → Class I caries / planned Class I filling",
          "S on tooth 3 → pit and fissure sealant needed",
          "Diagonal hatching on tooth 4 → gold/porcelain crown",
          "Circle at apex of tooth 8 → periapical abscess",
          "Zigzag on crown of tooth 8 → fracture line present",
          "Circled tooth with rotation arrow on tooth 15/27 → impacted AND rotated tooth",
          "X through tooth 32 → missing tooth (already absent)",
          "Connected crowns on teeth 19–21 with pontic → fixed bridge replacing missing tooth 20",
        ],
      },
    ],
    exam: [
      "Always establish: which arch (upper/lower) → which side (patient's right/left) → which tooth → which surface",
      "Page LEFT = patient's RIGHT | Page RIGHT = patient's LEFT",
      "Upper buccal = top of circle | Lower buccal = BOTTOM of circle (they flip)",
      "Midline side of any tooth = MESIAL | Away from midline = DISTAL",
      "⭐ Exam gives a marked diagram and asks: what treatment is indicated on tooth number X?",
      "Practice reading diagrams — 1–2 diagram questions guaranteed in the exam",
    ],
  },
];

const quickFire = [
  ["Charting =", "Recording oral conditions using symbols, numbers & colours"],
  ["Who marks the chart?", "Dental assistant — based on dentist's dictated findings"],
  ["Chart used for?", "Billing, diagnosis, consultation"],
  ["Patient orientation on chart", "Patient's RIGHT = LEFT side of page (mirror view)"],
  ["Two chart types?", "Anatomical (tooth-shaped) and Geometric (circle-based)"],
  ["Geometric chart centre =", "Occlusal surface"],
  ["BLACK colour =", "Existing conditions (active caries, fractures)"],
  ["LIGHT BLUE =", "Existing treatment done by previous dentist"],
  ["DARK BLUE =", "Treatment completed by YOUR dentist recently"],
  ["RED =", "Treatment planned / to be done"],
  ["Most used colour =", "Red — planned treatments"],
  ["Who classified caries?", "GV Black — 6 classes"],
  ["Class I location?", "Pits & fissures — occlusal of molars/premolars + lingual of anteriors"],
  ["Class II location?", "Proximal of POSTERIORS only (molars & premolars)"],
  ["Class III location?", "Proximal of anteriors — incisal edge NOT involved"],
  ["Class IV location?", "Proximal of anteriors — incisal edge IS involved"],
  ["Class V location?", "Gingival one-third — BOTH anteriors & posteriors"],
  ["Class VI location?", "Cusp TIPS — molars, premolars, canines"],
  ["90% of caries begin in?", "Pits and fissures"],
  ["Cuspid =", "Canine"],
  ["Bicuspid =", "Premolar"],
  ["MOD =", "Mesio-Occluso-Distal (not a GV Black class)"],
  ["Single diagonal (/) on tooth =", "Tooth to be extracted"],
  ["X through tooth =", "Tooth already missing"],
  ["S on tooth =", "Pit and fissure sealant"],
  ["SS on tooth =", "Stainless steel crown"],
  ["Hatching on crown =", "Crown (gold or porcelain)"],
  ["Circle at root apex =", "Periapical abscess"],
  ["Zigzag on crown =", "Fracture line"],
  ["Rotation arrow =", "Rotated tooth"],
  ["Entire tooth encircled =", "Impacted tooth (under bone)"],
  ["Arrow pointing sideways =", "Drifting tooth"],
  ["Thin outline on labial surface =", "Veneer"],
  ["Two parallel lines between teeth =", "Diastema (spacing/gap)"],
  ["Horizontal lines on root =", "Implant"],
  ["Line through root longitudinally =", "Root canal treatment (RCT)"],
  ["Darkened crown + line in root =", "Post and core + RCT"],
  ["Connected outlined crowns =", "Fixed bridge"],
  ["Red border around old filling =", "Secondary (recurrent) caries"],
  ["O =", "Occlusal"],
  ["B =", "Buccal"],
  ["L/Li =", "Lingual"],
  ["M =", "Mesial"],
  ["D =", "Distal"],
  ["MOD abbreviation =", "Mesio-Occluso-Distal"],
  ["MID abbreviation =", "Mesio-Inciso-Distal (anteriors)"],
  ["MO =", "Mesio-Occlusal"],
  ["DO =", "Disto-Occlusal"],
  ["DB =", "Disto-Buccal"],
  ["FDI most used in?", "Gulf countries (UAE, Saudi, Qatar)"],
  ["FDI '21' =", "Permanent upper left central incisor"],
];

export default function DentalChartingNotes() {
  const [active, setActive] = useState(null);
  const [examOnly, setExamOnly] = useState(false);
  const [showQuick, setShowQuick] = useState(false);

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
          The Gulfie Dentist · DHA Exam Prep
        </div>
        <h1 style={{
          fontSize: "clamp(20px, 5vw, 32px)", fontWeight: 900, margin: "0 0 4px",
          background: "linear-gradient(90deg, #c8405a, #3d9fd4)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.2,
        }}>
          Dental Charting
        </h1>
        <div style={{ fontSize: 13, color: "#777", marginBottom: 4 }}>
          Intro · Colour Coding · Caries Classes · Symbols · Abbreviations · Diagram Reading
        </div>
        <div style={{ display: "inline-block", background: "rgba(0,184,148,0.15)", border: "1px solid rgba(0,184,148,0.3)",
          borderRadius: 20, padding: "4px 14px", fontSize: 11, color: "#00b894", marginBottom: 18 }}>
          ✓ Built from full transcript + 21-slide PDF
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setExamOnly(!examOnly)} style={{
            padding: "9px 22px", borderRadius: 30, border: "none", cursor: "pointer",
            fontWeight: 700, fontSize: 13,
            background: examOnly ? "linear-gradient(135deg, #c8405a, #3d9fd4)" : "rgba(255,255,255,0.08)",
            color: examOnly ? "#fff" : "#fff", transition: "all 0.25s",
          }}>
            {examOnly ? "⭐ Exam Points Only" : "📚 Full Detailed Notes"}
          </button>
          <button onClick={() => setShowQuick(!showQuick)} style={{
            padding: "9px 22px", borderRadius: 30, border: "none", cursor: "pointer",
            fontWeight: 700, fontSize: 13,
            background: showQuick ? "linear-gradient(135deg, #c8405a, #3d9fd4)" : "rgba(255,255,255,0.08)",
            color: "#fff", transition: "all 0.25s",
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

      {/* Quick Fire Panel */}
      {showQuick && (
        <div style={{
          maxWidth: 900, margin: "0 auto 28px",
          background: "rgba(200,64,90,0.05)", border: "1px solid rgba(200,64,90,0.2)",
          borderRadius: 16, padding: "20px",
        }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase",
            color: "#c8405a", marginBottom: 14 }}>⚡ Quick Fire — {quickFire.length} Facts</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 8 }}>
            {quickFire.map(([q, a], i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 12px",
                borderLeft: "3px solid rgba(200,64,90,0.4)",
              }}>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 4, lineHeight: 1.4 }}>{q}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#e88090", lineHeight: 1.4 }}>{a}</div>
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
              borderRadius: 14, overflow: "hidden",
              transition: "all 0.2s",
              boxShadow: isOpen ? `0 4px 30px ${sec.color}18` : "none",
            }}>
              {/* Card Header */}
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

              {/* Expanded Content */}
              {isOpen && (
                <div style={{ padding: "0 20px 20px" }}>
                  {/* Full Notes */}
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
                                  : p.startsWith("Step") ? "#d0e8ff"
                                  : "#ddd",
                                fontStyle: p.startsWith("Example:") ? "italic" : "normal",
                              }}>{p}</div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Exam Points */}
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
            ["📋", "Intro to Charting", "#4A90D9", "Definition · Chart types · Orientation · Systems"],
            ["🎨", "Colour Coding", "#E94F7C", "Black · Light Blue · Dark Blue · Red"],
            ["🦷", "Caries Classification", "#00B894", "Class I–VI · MOD · GV Black"],
            ["✏️", "Charting Symbols", "#7B61FF", "Extraction · Crown · RCT · Implant · Bridge"],
            ["🔤", "Abbreviations", "#F39C12", "O B L M D · MOD · MID · MO DO DB MB"],
            ["📐", "Reading Diagrams", "#E17055", "Orientation · Surface ID · Step-by-step method"],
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
        Dental Charting · Full revision notes from lecture transcript + 21-slide PDF
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  {
    id: "intro",
    emoji: "👩⚕️",
    title: "Who is a Dental Assistant?",
    color: "#E94F7C",
    notes: [
      {
        heading: "Definition",
        points: [
          "A professional trained in BOTH dentistry techniques AND general office duties",
          "You are responsible for patient care, office duties, and laboratory duties",
          "Must have thorough knowledge of equipment, supplies, instruments, and techniques for every dental procedure",
          "Must know proper disinfection and sterilization techniques for infection control",
        ],
      },
      {
        heading: "Role in the Clinic",
        points: [
          "In small clinics — you handle EVERYTHING: reception desk + treatment room",
          "You are the person who 'runs the show' — managing the clinic almost entirely",
          "Some hospitals have a separate dental receptionist, but in small clinics it's all you",
          "This course is specifically for Gulf countries (UAE, Saudi, Qatar etc.) — theory + practical",
        ],
      },
    ],
    exam: [
      "Definition: trained in dentistry techniques + performs general office duties",
      "Includes: patient care, office duties, laboratory duties",
      "Must know: equipment, supplies, instruments, techniques, disinfection & sterilization",
    ],
  },
  {
    id: "clinical-data",
    emoji: "📋",
    title: "(a) Clinical Data Management",
    color: "#4A90D9",
    notes: [
      {
        heading: "Record Keeping",
        points: [
          "Taking the patient's name, personal details, and what treatment they are looking for",
          "Understanding what the patient needs before they see the dentist",
          "Gulf countries: patients have insurance policies — record keeping must be very ACCURATE and STRICT",
          "Inaccurate records = insurance claims rejected = financial loss for clinic",
        ],
      },
      {
        heading: "Billing",
        points: [
          "Handling accounts — what treatment costs, insurance coverage, patient payments",
          "You manage the financial side of each patient visit",
        ],
      },
      {
        heading: "Charting",
        points: [
          "Charting = marking the patient's dental conditions on a standardized chart",
          "Dentist tells you: 'Tooth number X has carries (cavity)', 'Tooth Y has a gum problem', 'Tooth Z is missing'",
          "You must be able to mark each condition on the correct tooth in the correct notation",
          "Charting system will be taught in detail in a separate dedicated lecture",
          "Charting is one of the MOST IMPORTANT parts of record keeping in Gulf clinics",
        ],
      },
    ],
    exam: [
      "3 components: Record Keeping, Billing, Charting",
      "Charting = marking dental conditions (caries, missing teeth, gum problems) on a chart as told by dentist",
      "Gulf countries = strict accurate records required because of insurance",
    ],
  },
  {
    id: "sterilization",
    emoji: "🧼",
    title: "(b) Sterilization Management",
    color: "#00B894",
    notes: [
      {
        heading: "Instrument Sterilization & Storage",
        points: [
          "Sterilization has gained huge importance post-COVID pandemic",
          "Instruments must be sterilized AND stored properly after each use",
          "Bad storage = instruments get wet repeatedly → RUST forms",
          "Rusted instruments are NOT allowed to be used in Gulf clinics",
          "During clinic inspections — if rust or dust is found on instruments, the CLINIC GETS FINED",
          "Proper storage = neat, clean, dry — prevents rust and contamination",
          "Lecturer's boss: 'Clinic income depends not just on what comes in, but on how much goes out (expenses from replacing rusted instruments)'",
        ],
      },
      {
        heading: "Clinic Asepsis",
        points: [
          "Asepsis = the clinic environment must be completely FREE of all germs, dirt, and contaminants",
          "This includes the AIR — air must also be sterilized/sanitized",
          "After each patient treatment — the clinic area becomes contaminated",
          "⭐ EXAM: Know the DEFINITION of Asepsis — they give the definition and ask for the term",
          "Also know definitions of: Sterilization and Disinfection separately",
          "They are DIFFERENT terms — Sterilization kills ALL microorganisms; Disinfection reduces to safe level",
        ],
      },
      {
        heading: "Disinfection of Treatment Area",
        points: [
          "The treatment room/chair area is the MOST important area to disinfect",
          "Must be disinfected after EVERY SINGLE patient — no exceptions",
          "More critical than reception area or laboratory area",
          "Includes wiping down: dental chair, tray, light handle, bracket table, suction lines",
        ],
      },
    ],
    exam: [
      "⭐ MCQ: Know definitions — Asepsis vs Sterilization vs Disinfection (definition given → identify the term)",
      "Asepsis = clinic free of ALL germs including air",
      "Sterilization = kills ALL microorganisms",
      "Disinfection = reduces microorganisms to safe level",
      "Disinfect treatment area after EVERY patient",
      "Poor storage → rust → inspection fine",
    ],
  },
  {
    id: "patient",
    emoji: "🪑",
    title: "(c) Patient Management",
    color: "#7B61FF",
    notes: [
      {
        heading: "Seating the Patient",
        points: [
          "You are the FIRST person the patient meets when they enter the clinic",
          "New patients are often confused — where to go, what to do, how to sit on the dental chair",
          "You must guide them: where to sit, how to enter the chair, what to do next",
          "Lecturer: 'Patients may sit on the dentist's stool by mistake — you must guide them properly'",
          "Show them how to recline in the chair, where to place hands, what will happen next",
        ],
      },
      {
        heading: "Recording History & Details",
        points: [
          "Take full medical history at the counter before the dentist sees the patient",
          "This is CRUCIAL — you often know the patient's medical conditions before the dentist does",
          "If patient mentions cardiac problem / diabetes / gastric issue at counter → you MUST inform the dentist",
          "Sometimes dentist is busy and may not notice — it is YOUR responsibility to flag it",
          "Example: patient mentions acidity/gastric problem → dentist needs to know to prescribe safely",
        ],
      },
      {
        heading: "Directing & Clarifying Doubts",
        points: [
          "Nervous patients have MANY doubts before seeing the dentist",
          "Common patient questions: 'Will it be painful?', 'What do they do before extraction?', 'Will they inject me?', 'Is my child safe?', 'Is the dentist good?'",
          "You should be qualified enough to calmly address all these doubts",
          "Your reassurance reduces patient anxiety before they enter the treatment room",
        ],
      },
      {
        heading: "Oral Hygiene Recommendations",
        points: [
          "Patients will ask: 'Which toothpaste is good for my child?', 'I have gum problems, what paste to use?'",
          "Dentist does the PRESCRIPTIONS — but YOU can do RECOMMENDATIONS",
          "You must have thorough knowledge of oral hygiene products (toothpastes, mouthwashes, brushes)",
          "If unsure — always ask your dentist, but you should be knowledgeable enough to help",
        ],
      },
    ],
    exam: [
      "4 parts: Seating, Recording History & Details, Clarifying Doubts, Oral Hygiene Recommendations",
      "You = first point of contact for every patient",
      "You can RECOMMEND oral hygiene products (not prescribe — that's dentist's role)",
      "Always inform dentist of patient's medical conditions taken at counter",
      "Clarify patient doubts — will it hurt, what happens, is it safe etc.",
    ],
  },
  {
    id: "chairside",
    emoji: "🦷",
    title: "(d) Chair-Side Management",
    color: "#F39C12",
    notes: [
      {
        heading: "This is the CORE duty of a dental assistant",
        points: [
          "Chair-side = being right next to the dentist during treatment and assisting them",
          "You are the dentist's right hand during every procedure",
        ],
      },
      {
        heading: "Dental Materials & Instruments Handling",
        points: [
          "You must know all dental materials: composite, GIC (Glass Ionomer Cement), dentin bonding agent, and many more",
          "Each procedure uses different materials — you must know what is needed for each",
          "All materials covered procedure by procedure in later lectures",
          "Must handle instruments: know which instrument to pass, when to pass it, how to hold it",
        ],
      },
      {
        heading: "Chair-Side Positions",
        points: [
          "There is a specific position for the dental assistant depending on WHICH tooth is being treated",
          "Theoretically defined positions — you will be taught each one",
          "Both dentist AND assistant must have clear access and visibility to the treatment area",
          "Wrong position = blocks dentist's vision = problems during treatment",
        ],
      },
      {
        heading: "Dental Anatomy (Why YOU need it)",
        points: [
          "You might think anatomy is only for dentists — it is NOT",
          "Exam asks anatomy questions — you MUST know it",
          "More importantly: dentist gives instructions using anatomical terms during treatment",
          "Example: 'Put a piece of cotton on the BUCCAL side of the MOLAR tooth' — if you don't know buccal or molar, you cannot help",
          "Being a dental assistant = knowing almost everything the dentist knows",
        ],
      },
      {
        heading: "Dental Procedures",
        points: [
          "You must know what procedure is happening at each appointment",
          "Knowing the procedure = knowing what instruments and materials to prepare in advance",
          "Covered in detail in later lectures",
        ],
      },
    ],
    exam: [
      "4 parts: Dental materials & instruments, Chair-side positions, Dental anatomy, Dental procedures",
      "Core duty = assisting dentist directly during treatment",
      "You NEED dental anatomy — not just for exam, but to understand dentist's instructions",
      "Example: buccal side, molar, lingual, palatal — must know all terms",
      "Chair-side positions are specific per tooth being treated",
    ],
  },
  {
    id: "radiology",
    emoji: "☢️",
    title: "(e) Radiology Management",
    color: "#E17055",
    notes: [
      {
        heading: "Why Radiology is Critical",
        points: [
          "Radiology = diagnosing what CANNOT be seen or confirmed with naked eye",
          "Example: caries between teeth, bone loss, root problems — only visible on X-ray",
          "One of the most important skills for a dental assistant",
        ],
      },
      {
        heading: "Expose & Process X-ray",
        points: [
          "Exposing = taking the X-ray (correct positioning of patient and film/sensor, correct angulation)",
          "Processing = developing the X-ray (still needed in some Gulf clinics — especially in labour areas using traditional method)",
          "Digital X-ray systems = already ready after exposure, but you still need correct technique",
          "If X-ray is wrong: e.g. dentist asks for MOLAR X-ray and you capture PREMOLARS instead → dentist will scold you",
          "Correct angulation + correct film placement = correct diagnostic X-ray",
          "If something goes wrong — you must be able to identify the problem and correct it",
        ],
      },
      {
        heading: "Identify Anatomical Landmarks",
        points: [
          "You must be able to identify structures on the X-ray",
          "When dentist asks for a specific area — you must confirm the X-ray shows that area using landmarks",
          "Landmarks help confirm: 'Yes, this X-ray shows the molars I was asked to capture'",
          "Covered in detail in the radiology lecture",
        ],
      },
      {
        heading: "Rules & Regulations",
        points: [
          "You must stand a specific number of FEET away from the X-ray machine and patient during exposure",
          "Know the correct angulation rules",
          "Know the MAXIMUM radiation you are allowed to receive per month and per year",
          "Safety is critical — radiation exposure rules protect both you and the patient",
        ],
      },
    ],
    exam: [
      "3 duties: Expose & Process, Identify Anatomical Landmarks, Rules & Regulations",
      "Know correct positioning and angulation to capture the right area",
      "Know radiation safety: how far to stand, max exposure per month/year",
      "Anatomical landmarks confirm the correct area was captured on X-ray",
      "Both traditional and digital X-ray methods used in Gulf",
    ],
  },
  {
    id: "waste",
    emoji: "🗑️",
    title: "(f) Waste Management",
    color: "#636E72",
    notes: [
      {
        heading: "Overview",
        points: [
          "You may handle waste yourself OR hand it over to the dedicated waste management staff",
          "Either way — you must know WHICH waste goes into WHICH bin",
          "International color coding system is used for waste bins — must memorize",
          "Gulf countries especially UAE = excellent, strict, advanced waste management system",
          "Lecturer: 'UAE has a beautiful waste management system'",
        ],
      },
      {
        heading: "Types of Waste",
        points: [
          "USUAL WASTES: general non-hazardous waste — paper, wrappers, packaging etc.",
          "BIOMEDICAL WASTES: the important category — involves risk of infection",
          "Biomedical waste includes: blood-contaminated items, sharp instruments (needles, blades, burs), body fluids, extracted teeth, gloves used during treatment",
          "Sharp instruments = 'sharps' — have their own specific disposal container (yellow sharps bin)",
          "Each category of waste = different color bin — must know which is which",
        ],
      },
    ],
    exam: [
      "2 types: Usual Wastes and Biomedical Wastes",
      "⭐ International color coding for waste bins — must memorize which waste goes where",
      "Biomedical waste: blood, sharps, needles, contaminated items, extracted teeth",
      "Sharps = needles, blades, burs — special disposal container",
      "UAE has strict, advanced waste management system",
    ],
  },
  {
    id: "medications",
    emoji: "💊",
    title: "(g) Medications",
    color: "#6C5CE7",
    notes: [
      {
        heading: "Why You Need to Know Medications",
        points: [
          "You don't need full pharmacology — but BASIC knowledge is essential",
          "Dentist may ask YOU to give post-extraction medications to the patient while they see the next patient",
          "You must know what to give, how much, and to whom",
          "You often know the patient's medical history — must connect that to safe medication",
        ],
      },
      {
        heading: "5 Types of Medications",
        points: [
          "1. EMERGENCY medications — for medical emergencies in the clinic (epinephrine, antihistamines etc.)",
          "2. PRE-OPERATIVE medications — given BEFORE the procedure (e.g. antibiotics, sedatives)",
          "3. POST-OPERATIVE medications — given AFTER the procedure (e.g. painkillers, antibiotics after extraction)",
          "4. CHILDREN'S medications — different dosages than adults — must know correct pediatric doses",
          "5. DISEASE-SPECIFIC medications — adjusted for patients with cardiac issues, diabetes, gastric problems, etc.",
        ],
      },
      {
        heading: "Generic Names vs Brand Names",
        points: [
          "Must know GENERIC names (active ingredient) not just brand names",
          "Example: 'Dolo' is a brand — the generic is PARACETAMOL",
          "If 'Dolo' is not available and you only know the brand, you cannot find an alternative",
          "Knowing the generic = you can identify any equivalent brand available in the clinic",
          "Must also know: uses, indications, contraindications of each medication",
        ],
      },
      {
        heading: "Patient-Specific Consideration",
        points: [
          "If patient has cardiac issue, diabetes, or gastric problem — medications must be adjusted",
          "You took the history — if dentist misses the medical condition, YOU must inform them",
          "Example: patient has acidity → dentist must know before prescribing NSAIDs (can worsen gastric problems)",
          "Children's dosage is weight/age-based — you must know how to calculate or refer to dosage charts",
        ],
      },
    ],
    exam: [
      "5 types: Emergency, Pre-operative, Post-operative, Children's, Disease-specific",
      "Know GENERIC names, not just brand names (e.g. paracetamol = Dolo)",
      "Know: uses, indications, contraindications of dental medications",
      "Children = different dosage — must know pediatric doses",
      "Disease-specific: cardiac, diabetes, gastric conditions change medication choices",
      "You may be asked to give post-op medications — must know what to give",
    ],
  },
  {
    id: "emergency",
    emoji: "🚨",
    title: "(h) Emergency Management",
    color: "#D63031",
    notes: [
      {
        heading: "Why Every Medical Professional Must Know This",
        points: [
          "Medical emergencies can happen ANYWHERE — not just in the clinic",
          "Lecturer's personal story: while on public transport, a patient had an emergency — she was called because people knew she was a dentist",
          "'Thank God I had done my CPR classes — I was able to help until the ambulance arrived'",
          "As a dental professional, you are expected to respond to emergencies even in public",
          "CPR training is MANDATORY — take CPR classes",
        ],
      },
      {
        heading: "3 Types of Emergencies",
        points: [
          "1. GENERAL emergencies — syncope (fainting), types and levels of syncope",
          "2. MEDICAL emergencies — systemic medical conditions",
          "3. DENTAL emergencies — trauma and dental-specific crises",
        ],
      },
      {
        heading: "General Emergencies",
        points: [
          "Syncope = fainting — most common emergency in dental clinic",
          "Must know: the types of syncope and the levels of severity",
          "Know how to position the patient (lay flat, elevate legs)",
          "Know when to call for additional help",
        ],
      },
      {
        heading: "Medical Emergencies",
        points: [
          "Hypertension = high blood pressure — patient may feel dizzy, headache, chest pain",
          "Hyperventilation = over-breathing — patient breathes too fast, may feel dizzy or faint",
          "Hypotension = low blood pressure — patient may faint suddenly",
          "Know the signs, symptoms, and basic management of each",
        ],
      },
      {
        heading: "Dental Emergencies",
        points: [
          "Patients may walk in with: accidental injuries, facial trauma, bleeding mouth, broken teeth, broken jaw bones",
          "YOU are the first person they encounter at the counter",
          "Must know: what to advise the patient to do and what NOT to do until the dentist sees them",
          "Example: knocked-out tooth — must know correct first-aid (don't scrub the root, store in milk/saliva)",
          "Example: excessive bleeding after extraction — must know pressure application technique",
          "Your correct first-response can make a significant difference to the outcome",
        ],
      },
    ],
    exam: [
      "3 types: General, Medical, Dental emergencies",
      "⭐ Syncope = fainting — know types and levels",
      "Medical: Hypertension, Hyperventilation, Hypotension — know signs and basic management",
      "Dental emergency first aid: trauma, knocked-out tooth, bleeding — know what to do/not do",
      "CPR is essential — all dental professionals must be trained",
      "You = first responder at the counter for walk-in dental emergencies",
    ],
  },
];

export default function DetailedIntroNotes() {
  const [active, setActive] = useState(null);
  const [examOnly, setExamOnly] = useState(false);
  const [showQuick, setShowQuick] = useState(false);

  const quickFire = [
    ["Dental assistant =", "Trained in dentistry techniques + general office duties"],
    ["3 parts of Clinical Data Mgmt", "Record Keeping, Billing, Charting"],
    ["Charting =", "Marking dental conditions on a chart as told by dentist"],
    ["Gulf countries need strict records because", "Patients have insurance policies"],
    ["Asepsis =", "Clinic completely free of ALL germs including air"],
    ["Sterilization =", "Kills ALL microorganisms"],
    ["Disinfection =", "Reduces microorganisms to a safe level"],
    ["Disinfect treatment area", "After EVERY single patient"],
    ["Bad instrument storage leads to", "Rust → clinic fined during inspection"],
    ["Patient management 4 parts", "Seating, Recording history, Clarifying doubts, Oral hygiene advice"],
    ["You can RECOMMEND (not prescribe)", "Oral hygiene products (toothpaste, mouthwash)"],
    ["Chairside core duty =", "Assisting dentist directly during treatment"],
    ["Why assistant needs dental anatomy", "Dentist gives instructions using anatomical terms"],
    ["Example: 'buccal side of molar' =", "Outside of the back tooth — must know this!"],
    ["Radiology 3 duties", "Expose & Process, Identify landmarks, Rules & Regulations"],
    ["Traditional X-ray still used in", "Labour area clinics in Gulf countries"],
    ["Radiation safety rule", "Stand specific feet away; know max monthly/annual exposure"],
    ["2 waste types", "Usual Wastes + Biomedical Wastes"],
    ["Biomedical waste includes", "Blood, sharps, needles, body fluids, extracted teeth"],
    ["5 medication types", "Emergency, Pre-op, Post-op, Children's, Disease-specific"],
    ["Know generic not brand name e.g.", "Paracetamol (not just Dolo)"],
    ["3 emergency types", "General, Medical, Dental"],
    ["Syncope =", "Fainting — most common dental clinic emergency"],
    ["3 medical emergencies", "Hypertension, Hyperventilation, Hypotension"],
    ["Knocked-out tooth — don't", "Scrub the root — store in milk/saliva instead"],
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0a0a14 0%, #12101e 50%, #0a1410 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#f0f0f0",
      padding: "24px 16px 60px",
    }}>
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

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 11, letterSpacing: 5, textTransform: "uppercase", color: "#444", marginBottom: 6 }}>
          The Gulfie Dentist · Dr. Mayakha Mariam
        </div>
        <h1 style={{
          fontSize: "clamp(20px, 5vw, 32px)", fontWeight: 900, margin: "0 0 4px",
          background: "linear-gradient(90deg, #f7971e, #ffd200)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.2,
        }}>
          Lecture 1: Introduction
        </h1>
        <div style={{ fontSize: 13, color: "#777", marginBottom: 4 }}>Duties of a Dental Assistant · Full Detailed Notes</div>
        <div style={{ display: "inline-block", background: "rgba(0,184,148,0.15)", border: "1px solid rgba(0,184,148,0.3)",
          borderRadius: 20, padding: "4px 14px", fontSize: 11, color: "#00b894", marginBottom: 18 }}>
          ✓ Built from full transcript + all 13 slides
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

              {/* Expanded */}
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
                                color: p.startsWith("⭐") ? "#ffe97a" : p.startsWith("Example:") ? "#aaddff" : "#ddd",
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

      {/* 8 Duties Summary */}
      <div style={{
        maxWidth: 900, margin: "24px auto 0",
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14, padding: "18px 20px",
      }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase",
          color: "#888", marginBottom: 14 }}>📌 All 8 Duties at a Glance</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 8 }}>
          {[
            ["(a)", "Clinical Data Management", "#4A90D9", "Record Keeping · Billing · Charting"],
            ["(b)", "Sterilization Management", "#00B894", "Sterilize · Asepsis · Disinfect"],
            ["(c)", "Patient Management", "#7B61FF", "Seating · History · Doubts · Oral Hygiene"],
            ["(d)", "Chair-side Management", "#F39C12", "Materials · Positions · Anatomy · Procedures"],
            ["(e)", "Radiology Management", "#E17055", "Expose · Process · Landmarks · Rules"],
            ["(f)", "Waste Management", "#636E72", "Usual Waste · Biomedical Waste · Colour Codes"],
            ["(g)", "Medications", "#6C5CE7", "Emergency · Pre/Post-op · Children · Disease"],
            ["(h)", "Emergency Management", "#D63031", "General · Medical · Dental · CPR"],
          ].map(([letter, name, color, sub]) => (
            <div key={letter} style={{
              background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "12px 14px",
              borderLeft: `3px solid ${color}`,
            }}>
              <div style={{ fontSize: 10, color: "#555", marginBottom: 2 }}>{letter}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: 11, color: "#666", lineHeight: 1.5 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 20, color: "#2a2a2a", fontSize: 11 }}>
        Detailed notes from full transcript + 13-slide PDF · Lecture 1 Introduction
      </div>
    </div>
  );
}

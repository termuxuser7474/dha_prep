import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const sections = [
  {
    id: "oral-cavity",
    emoji: "👄",
    title: "Oral Cavity",
    color: "#E94F7C",
    notes: [
      {
        heading: "Overview",
        points: [
          "Spans from the lips (oral fissure) anteriorly to the oropharyngeal isthmus posteriorly",
          "Divided into two parts by the upper (maxillary) and lower (mandibular) dental arches",
          "Two divisions: vestibule and the mouth cavity proper",
        ],
      },
      {
        heading: "Tooth Surface Directions",
        points: [
          "Labial Surface — the surface of the tooth facing towards the lips",
          "Buccal Surface — the surface of the teeth facing towards the cheek mucosa",
          "Palatal Surface — the surface of the teeth facing towards the palate",
          "Lingual Surface — the surface of the tooth facing towards the tongue",
          "⭐ EXAM: Know ALL four surface names and their directions — MCQs commonly test these",
        ],
      },
    ],
    exam: [
      "Oral cavity: from oral fissure (lips) → oropharyngeal isthmus",
      "2 divisions: vestibule + mouth cavity proper",
      "Upper teeth = Maxillary | Lower teeth = Mandibular",
      "4 surfaces: Labial (lips), Buccal (cheeks), Palatal (palate), Lingual (tongue)",
    ],
  },
  {
    id: "landmarks",
    emoji: "🗺️",
    title: "Landmarks of the Oral Cavity",
    color: "#4A90D9",
    notes: [
      {
        heading: "Why These Landmarks Matter",
        points: [
          "Dental assistant uses these when taking radiographs, placing topical anaesthetic, recognizing healthy tissue, and recording medical history",
          "Dentist gives instructions using these terms — you MUST know all of them",
        ],
      },
      {
        heading: "Key Landmarks (Definition → Term format for MCQs)",
        points: [
          "Frenum — raised folds of tissue extending from the alveolar mucosa through the vestibule to the buccal and labial mucosa; attaches lip so it doesn't pull away while speaking",
          "Incisive Papilla — tissue projection covering the incisive foramen on the anterior hard palate, just behind the maxillary central incisors; injection site for upper anterior teeth anaesthesia",
          "Palatine Rugae — firm ridges of tissue on the hard palate; important in complete dentures — DO NOT put holes in this area",
          "Hard Palate — anterior, bony portion of the roof of the mouth (pink to brownish pink)",
          "Soft Palate — posterior, non-bony portion of the roof of the mouth (darker pink or yellowish); no bone above or below",
          "Uvula — non-bony, muscular projection hanging from the midline at the posterior soft palate; DO NOT suction here — very sensitive",
          "Maxillary Tuberosity — a bulge of bone posterior to the most posterior maxillary molar; key in extractions and complete dentures",
          "⭐ EXAM: 'Bulge of bone posterior to the most posterior maxillary molar' = Maxillary Tuberosity",
          "Mucosa — tissue lining the inner surface of lips and cheeks",
          "Gingiva — mucosal tissue surrounding portions of the maxillary and mandibular teeth and bone (= gums in layman's terms)",
          "Vestibule — inside the mouth, a pocket formed by the soft tissue of the cheeks and the gingiva; 'valley' between lip and teeth",
          "Tonsils — lymphoid tissue located in the oral pharynx; swell when infected",
          "Parotid Papilla — slight fold of tissue covering the opening to the parotid gland on the buccal mucosa adjacent to maxillary first molars (NOTE: the slide says first molars; some references say second premolar area — know both)",
        ],
      },
    ],
    exam: [
      "⭐ Bulge of bone behind last upper molar = Maxillary Tuberosity",
      "⭐ Incisive papilla = injection site for upper anterior teeth",
      "Frenum = raised folds of tissue attaching lip to alveolar mucosa",
      "Palatine rugae = firm ridges on hard palate (do NOT drill here in dentures)",
      "Uvula = muscular projection from soft palate — do NOT suction here",
      "Gingiva = medical term for gums",
      "Vestibule = pocket between cheeks and gingiva",
      "Tonsils = lymphoid tissue in oral pharynx",
    ],
  },
  {
    id: "palate",
    emoji: "🏛️",
    title: "The Palate (Roof of the Mouth)",
    color: "#00B894",
    notes: [
      {
        heading: "Two Parts of the Palate",
        points: [
          "Hard Palate — anterior (front) portion; bony plate formed by the processes of the maxilla; pink to brownish pink in color",
          "Soft Palate — posterior (back) portion; non-bony, comprised of soft tissue; darker pink or yellowish in color",
          "Example: Insert thumb in mouth and touch the roof — front part feels hard (hard palate), back part feels soft (soft palate)",
          "Uvula hangs from the end of the soft palate",
          "The palate divides the nasal cavity from the oral cavity",
        ],
      },
    ],
    exam: [
      "Hard palate = anterior, bony — formed by processes of the maxilla",
      "Soft palate = posterior, non-bony — soft tissue only",
      "Palate = separates nasal cavity from oral cavity",
      "Uvula = hangs from posterior end of soft palate",
    ],
  },
  {
    id: "tongue",
    emoji: "👅",
    title: "Landmarks of the Tongue",
    color: "#7B61FF",
    notes: [
      {
        heading: "Dorsal Surface (Top/Front)",
        points: [
          "Apex — the very tip (front) of the tongue",
          "Dorsal surface — the upper/top surface of the tongue",
          "Median sulcus — midline groove running down the centre of the dorsal surface",
          "Fungiform papillae — mushroom-shaped, located on the anterior (front) area of dorsal surface",
          "Filiform papillae — MOST NUMEROUS papillae, distributed across the dorsal surface",
          "Circumvallate (vallate) papillae — large papillae near the back of tongue, towards the soft palate area",
          "Foliate papillae — located on the sides (lateral edges) of the tongue, towards the back",
          "All papillae contain nerve endings — they provide taste sensation",
        ],
      },
      {
        heading: "Ventral Surface (Underside)",
        points: [
          "Ventral surface — the lower/under surface of the tongue",
          "Frenulum of tongue — attaches the floor of the mouth to the ventral tongue; if too short → tongue tie",
          "Deep lingual artery and vein — run along the underside; do NOT injure during surgery",
          "Sublingual caruncle (greater sublingual duct) — the main pore opening on either side of the central line under the tongue; releases saliva from submandibular gland (Wharton's duct opens here)",
          "Lesser sublingual ducts — small pores from the sublingual gland also open here",
          "Sublingual fold — fold of mucosa overlying the sublingual gland",
          "Fimbriated fold — fringe-like fold on the ventral surface",
          "Anterior lingual gland — located on the underside near the tip",
          "⭐ This area constantly pools with saliva — suction is often placed under the tongue here",
          "Example: Do NOT force suction tip into the pores — the tissue is very sensitive and will swell, causing the patient pain at the next appointment",
        ],
      },
    ],
    exam: [
      "Dorsal = top surface | Ventral = underside",
      "Most numerous papillae = Filiform",
      "Median sulcus = midline groove on dorsal surface",
      "Circumvallate papillae = near the back of tongue",
      "Foliate papillae = sides of tongue",
      "Frenulum too short = tongue tie",
      "Sublingual caruncle = opening of Wharton's duct under tongue",
      "Suction placed under tongue due to saliva pooling from duct openings",
    ],
  },
  {
    id: "salivary",
    emoji: "💧",
    title: "The Salivary Glands",
    color: "#F39C12",
    notes: [
      {
        heading: "3 Major Pairs of Salivary Glands",
        points: [
          "Function: secrete saliva to assist in chewing, swallowing, lubrication, and digestion",
        ],
      },
      {
        heading: "Parotid Gland",
        points: [
          "LARGEST of the three salivary glands",
          "Location: just below and in front of the ear",
          "Duct: Stensen's duct (also called Parotid duct) — opens into the mouth on the buccal mucosa opposite the upper molars (parotid papilla)",
          "⭐ EXAM: Why is cotton placed opposite upper molars? Because of Stensen's duct releasing saliva there",
        ],
      },
      {
        heading: "Submandibular Gland",
        points: [
          "Size: approximately the size of a walnut",
          "Location: inside the mandible, in the posterior area",
          "Duct: Wharton's duct — opens into the mouth at the sublingual caruncle (under the tongue)",
          "Second largest of the major salivary glands",
        ],
      },
      {
        heading: "Sublingual Gland",
        points: [
          "SMALLEST of the three major salivary glands",
          "Location: floor of the mouth",
          "Duct: multiple lesser sublingual ducts that open directly into the floor of the mouth",
          "No single large duct like the other two glands",
        ],
      },
    ],
    exam: [
      "3 major pairs: Parotid, Submandibular, Sublingual",
      "Largest = Parotid | Duct = Stensen's (opens opposite upper molars)",
      "Submandibular = walnut-sized | Duct = Wharton's (opens under tongue at sublingual caruncle)",
      "Smallest = Sublingual | On floor of mouth | Multiple small ducts",
      "⭐ Cotton opposite upper molars = because of Stensen's duct",
      "Saliva function: chewing, swallowing, lubrication, digestion",
    ],
  },
  {
    id: "bones-head",
    emoji: "💀",
    title: "Bones of the Head",
    color: "#E17055",
    notes: [
      {
        heading: "Two Sections of the Skull",
        points: [
          "Cranium — covers and protects the brain; comprised of 8 bones",
          "Face — consists of 14 bones, including the maxilla and mandible",
        ],
      },
      {
        heading: "14 Facial Bones",
        points: [
          "Nasal bones (2) — form the bridge of the nose",
          "Vomer bone (1) — single bone on the inside of the nasal cavity",
          "Inferior Nasal Concha (2) — scroll-like bones on the outside of the nasal cavity",
          "Palatine bones (2) — paired, flat, irregular facial bone; forms part of nasal cavity, oral cavity, and orbit of the eye",
          "Lacrimal bones (2) — small and very delicate; anterior to ethmoid bone; form part of the orbit; related to the lacrimal (tear) gland",
          "Zygomatic bones (2) — form the cheeks",
          "Maxilla (2) — largest of the facial bones; upper jaw; holds upper teeth; important for orbit, nose, and palate",
          "Mandible (1) — only movable bone of the face; lower jaw",
        ],
      },
    ],
    exam: [
      "Skull = Cranium (8 bones) + Face (14 bones)",
      "Only movable bone of the face = Mandible",
      "Largest facial bone = Maxilla",
      "Zygomatic bones = form the cheeks",
      "Nasal bones = bridge of nose | Vomer = inside nasal cavity",
      "Lacrimal bones = near orbit; associated with tear gland",
      "14 facial bones total — memorize count for each",
    ],
  },
  {
    id: "maxilla",
    emoji: "🦷",
    title: "Maxilla (Upper Jaw)",
    color: "#6C5CE7",
    notes: [
      {
        heading: "Overview",
        points: [
          "Also known as the upper jaw — a vital viscerocranium structure of the skull",
          "Involved in formation of the orbit, nose, and palate",
          "Holds the upper teeth; plays important role in mastication and communication",
          "The maxilla on one side pairs with the corresponding bone on the opposite side via the intermaxillary suture",
          "The body of the maxilla is the largest part of the bone, shaped like a pyramid",
        ],
      },
      {
        heading: "4 Processes of the Maxilla",
        points: [
          "Frontal process — extends upward to the frontal bone",
          "Zygomatic process — connects to the zygomatic bone (cheek area)",
          "Palatine process — forms part of the hard palate; divides oral cavity from nasal cavity",
          "Alveolar process — the immediate bone on which the teeth are fixed (tooth socket); bone that actually holds each tooth",
          "⭐ CRITICAL: When a tooth is lost, the alveolar process resorbs (disappears) — this is why denture patients develop a 'short mouth' appearance over time",
        ],
      },
    ],
    exam: [
      "4 processes: Frontal, Zygomatic, Palatine, Alveolar",
      "Alveolar process = bone that holds the teeth in their sockets",
      "⭐ Alveolar process resorbs when teeth are lost",
      "Maxilla = largest facial bone; holds upper teeth",
      "Palatine process = divides oral cavity from nasal cavity",
    ],
  },
  {
    id: "mandible",
    emoji: "🦴",
    title: "Mandible (Lower Jaw)",
    color: "#D63031",
    notes: [
      {
        heading: "Overview",
        points: [
          "Only movable bone of the face",
          "Horseshoe-shaped body that is horizontal with 2 vertical extensions called rami (ramus)",
          "Hangs from the skull on a hinge axis at the Temporomandibular Joint (TMJ)",
        ],
      },
      {
        heading: "Parts of the Mandible",
        points: [
          "Body — the main horizontal portion; largest part",
          "Ramus — the vertical portion on each side",
          "Angle of mandible — the sharp junction between the ramus and body; pronounced in men (sharp), curved in women",
          "Condyle — posterior projection at the top of the ramus; articulates with the temporal bone to form the TMJ",
          "Coronoid process — anterior projection at the top of the ramus; visible on X-rays as a shadow in maxillary posterior radiographs",
          "Sigmoid notch — the concave curve between the condyle and coronoid process",
          "Mental foramen — opening on the body of the mandible; important for injections and identifiable on X-rays",
          "Symphysis — the front midpoint of the mandible",
          "Mandibular foramen — opening on the inner surface of the ramus; entry point for the inferior alveolar nerve",
          "Inferior alveolar canal — runs through the body of the mandible, carrying the inferior alveolar nerve",
        ],
      },
      {
        heading: "Temporomandibular Joint (TMJ)",
        points: [
          "Formed by the condyle of the mandible + the temporal bone",
          "TMJ is supported by ligaments; muscles of mastication control its movements",
          "One of the most crucial joints in the body",
          "Example: Patient reports pain 'in front of my ear while chewing' → likely TMJ disorder",
          "Advise patients to chew on both sides to protect the TMJ",
        ],
      },
    ],
    exam: [
      "Only movable facial bone = Mandible",
      "TMJ = Temporal bone + Condyle of mandible",
      "Pain in front of ear while chewing = TMJ disorder",
      "Condyle = posterior projection; Coronoid process = anterior projection",
      "Mental foramen = on body; important for injections and seen on X-rays",
      "Coronoid process = appears as shadow on maxillary posterior X-rays",
      "Alveolar process resorbs → TMJ problems develop long term after tooth loss",
    ],
  },
  {
    id: "muscles",
    emoji: "💪",
    title: "Muscles of Mastication",
    color: "#00B894",
    notes: [
      {
        heading: "Overview",
        points: [
          "4 muscles that move the mandible for chewing (mastication)",
          "All muscles of mastication are innervated by motor fibers of the mandibular branch of the trigeminal nerve (CN V3)",
          "Main arterial supply comes from branches of the maxillary artery",
          "Upper jaw (maxilla) does NOT move — only the mandible moves during chewing",
        ],
      },
      {
        heading: "The 4 Muscles",
        points: [
          "Temporalis — fan-shaped muscle located on the side/top of the skull; large and fan-like spread",
          "Masseter — the main bulk chewing muscle; located on the cheek/jaw area (the muscle you feel when you clench your teeth)",
          "Medial pterygoid — located on the medial (inner) side; attached to the pterygoid bone",
          "Lateral pterygoid — located on the lateral (outer) side; attached to the pterygoid bone",
        ],
      },
      {
        heading: "5 Mandibular Movements",
        points: [
          "Protrusion (protraction) — moves the mandible forward",
          "Retraction — pulls the mandible backward",
          "Elevation — elevates the mandible and CLOSES the mouth",
          "Depression — depresses the mandible and OPENS the mouth",
          "Rotation — produces side-to-side movements of the mandible",
          "Example: To open your mouth, the mandible DEPRESSES. To close, it ELEVATES.",
        ],
      },
    ],
    exam: [
      "4 muscles: Temporalis (fan-shaped), Masseter, Medial pterygoid, Lateral pterygoid",
      "All innervated by: CN V3 — mandibular branch of trigeminal nerve",
      "5 movements: Protrusion, Retraction, Elevation (closes), Depression (opens), Rotation",
      "⭐ Depression = opens mouth | Elevation = closes mouth",
      "Only mandible moves — maxilla is fixed",
    ],
  },
  {
    id: "nerves",
    emoji: "⚡",
    title: "Nerves of the Head & Neck",
    color: "#4A90D9",
    notes: [
      {
        heading: "Overview",
        points: [
          "4 cranial nerves innervate the face and oral cavity: Trigeminal, Facial, Glossopharyngeal, and Hypoglossal",
          "Most important to dental auxiliaries = Trigeminal Nerve — because it innervates both the maxilla and mandible",
          "Trigeminal nerve divides into 3 branches: Ophthalmic nerve, Maxillary nerve, Mandibular nerve",
        ],
      },
      {
        heading: "Maxillary Branch (CN V2) — Upper Teeth",
        points: [
          "Sensory nerve innervating: nose, cheeks, palate, gingiva, maxillary teeth, maxillary sinus, tonsils, nasopharynx, and other facial structures",
          "Posterior Superior Alveolar (PSA) nerve — supplies the upper molars",
          "Middle Superior Alveolar nerve — supplies upper premolars",
          "Anterior Superior Alveolar (ASA) / Infraorbital nerve — supplies upper anterior teeth (incisors and canines)",
          "Greater Palatine Nerve (GP) — supplies the posterior palatal soft tissue (back of the palate)",
          "Nasopalatine nerve — supplies the anterior palatal soft tissue (front of the palate)",
          "⭐ EXAM: For upper teeth anaesthesia you must block BOTH the tooth nerve AND the palatal nerve (GP or nasopalatine depending on which tooth)",
        ],
      },
      {
        heading: "Mandibular Branch (CN V3) — Lower Teeth",
        points: [
          "Largest division of the trigeminal nerve",
          "Innervates: mucosa, gingiva, floor of mouth, tongue, chin, lower lip area, and all lower teeth",
          "3 branches: Buccal branch, Lingual branch, Inferior alveolar branch",
          "Buccal branch — supplies the buccal soft tissue (cheek side gingiva)",
          "Lingual branch — supplies the tongue",
          "Inferior Alveolar Nerve — main nerve; supplies all lower teeth and soft tissue on one side",
          "→ Mental nerve (from inferior alveolar) — supplies lower soft tissue only (chin, lower lip area)",
          "→ Incisive nerve (from inferior alveolar) — supplies lower anterior teeth only",
          "⭐ EXAM: For lower extraction = Inferior alveolar nerve block (anaesthetizes teeth + soft tissue)",
          "⭐ EXAM: For root canal on lower anterior tooth = Incisive nerve block only (teeth only, no soft tissue needed)",
          "⭐ EXAM: Mental nerve = soft tissue only | Incisive nerve = teeth only",
        ],
      },
    ],
    exam: [
      "4 cranial nerves: Trigeminal, Facial, Glossopharyngeal, Hypoglossal",
      "Most important for dentistry = Trigeminal (CN V)",
      "3 divisions: Ophthalmic (V1), Maxillary (V2), Mandibular (V3)",
      "Upper molars = PSA nerve | Upper anteriors = Infraorbital / ASA nerve",
      "Posterior palate = Greater Palatine | Anterior palate = Nasopalatine",
      "⭐ Lower extraction = Inferior alveolar nerve block",
      "⭐ Lower endo (root canal) = Incisive nerve block only",
      "Mental nerve = soft tissue | Incisive nerve = teeth",
      "All mastication muscles innervated by CN V3",
    ],
  },
  {
    id: "circulation",
    emoji: "🩸",
    title: "Circulation of Head & Neck",
    color: "#636E72",
    notes: [
      {
        heading: "Arterial Supply",
        points: [
          "External carotid artery — supplies blood to the face and oral cavity; has numerous branches",
          "Arises from the common carotid artery in the neck (which comes from the heart)",
          "Branches supply facial muscles and teeth area",
        ],
      },
      {
        heading: "Venous Drainage",
        points: [
          "Blood from the face and oral cavity drains into either the external jugular vein or the internal jugular vein",
        ],
      },
    ],
    exam: [
      "Face and oral cavity blood supply = External carotid artery",
      "Venous drainage = External jugular vein OR Internal jugular vein",
      "External carotid artery comes from common carotid artery in the neck",
    ],
  },
];

export default function HeadNeckAnatomy() {
  const [active, setActive] = useState(null);
  const [examOnly, setExamOnly] = useState(false);
  const [showQuick, setShowQuick] = useState(false);

  const quickFire = [
    ["Oral cavity spans from", "Lips (oral fissure) → Oropharyngeal isthmus"],
    ["2 divisions of oral cavity", "Vestibule + Mouth cavity proper"],
    ["Buccal surface faces", "The cheek (mucosa)"],
    ["Palatal surface faces", "The palate (roof of mouth)"],
    ["Lingual surface faces", "The tongue"],
    ["Labial surface faces", "The lips"],
    ["Bulge behind last upper molar =", "Maxillary Tuberosity"],
    ["Incisive papilla is the injection site for", "Upper anterior teeth anaesthesia"],
    ["Palatine rugae =", "Firm ridges on the hard palate"],
    ["Uvula =", "Muscular projection from posterior soft palate — never suction here"],
    ["Gingiva =", "Medical term for gums"],
    ["Vestibule =", "Pocket between cheeks/lips and gingiva"],
    ["Most numerous papillae =", "Filiform papillae"],
    ["Circumvallate papillae located at", "Back of tongue, near soft palate"],
    ["Foliate papillae located at", "Sides (lateral edges) of tongue"],
    ["Median sulcus =", "Midline groove on dorsal surface of tongue"],
    ["Frenulum too short =", "Tongue tie"],
    ["Sublingual caruncle opens from", "Wharton's duct (submandibular gland)"],
    ["Largest salivary gland =", "Parotid gland"],
    ["Parotid duct name =", "Stensen's duct"],
    ["Stensen's duct opens opposite", "Upper molars (on buccal mucosa)"],
    ["Submandibular duct name =", "Wharton's duct"],
    ["Smallest salivary gland =", "Sublingual gland (floor of mouth)"],
    ["Saliva functions", "Chewing, swallowing, lubrication, digestion"],
    ["Cranium =", "8 bones (protects brain)"],
    ["Face =", "14 bones"],
    ["Only movable facial bone =", "Mandible"],
    ["Largest facial bone =", "Maxilla"],
    ["Zygomatic bones form", "The cheeks"],
    ["4 processes of maxilla", "Frontal, Zygomatic, Palatine, Alveolar"],
    ["Alveolar process holds", "The teeth in their sockets"],
    ["Alveolar process disappears when", "Teeth are lost (bone resorption)"],
    ["TMJ formed by", "Temporal bone + Condyle of mandible"],
    ["Pain in front of ear while chewing =", "TMJ disorder"],
    ["Condyle =", "Posterior projection at top of ramus"],
    ["Coronoid process =", "Anterior projection; visible on maxillary posterior X-rays"],
    ["Mental foramen located on", "Body of mandible; important for injections"],
    ["4 muscles of mastication", "Temporalis, Masseter, Medial pterygoid, Lateral pterygoid"],
    ["All mastication muscles innervated by", "CN V3 — mandibular branch of trigeminal"],
    ["Depression of mandible =", "Opening the mouth"],
    ["Elevation of mandible =", "Closing the mouth"],
    ["Most important dental nerve =", "Trigeminal nerve (CN V)"],
    ["Upper molars anaesthesia nerve =", "PSA (Posterior Superior Alveolar)"],
    ["Upper anteriors anaesthesia nerve =", "Infraorbital / ASA nerve"],
    ["Posterior palate anaesthesia =", "Greater Palatine nerve"],
    ["Anterior palate anaesthesia =", "Nasopalatine nerve"],
    ["Lower extraction nerve block =", "Inferior alveolar nerve block"],
    ["Lower endo (root canal) nerve =", "Incisive nerve block only"],
    ["Mental nerve supplies", "Lower soft tissue only (not teeth)"],
    ["Incisive nerve supplies", "Lower anterior teeth only (not soft tissue)"],
    ["Face blood supply =", "External carotid artery"],
    ["Facial venous drainage into", "External or internal jugular vein"],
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
          Lecture 2: Head & Neck Anatomy
        </h1>
        <div style={{ fontSize: 13, color: "#777", marginBottom: 4 }}>
          Oral Cavity · Tongue · Bones · Muscles · Nerves · Circulation
        </div>
        <div style={{ display: "inline-block", background: "rgba(0,184,148,0.15)", border: "1px solid rgba(0,184,148,0.3)",
          borderRadius: 20, padding: "4px 14px", fontSize: 11, color: "#00b894", marginBottom: 18 }}>
          ✓ Built from full transcript + 20-slide PDF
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

      {/* All Topics Summary */}
      <div style={{
        maxWidth: 900, margin: "24px auto 0",
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14, padding: "18px 20px",
      }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase",
          color: "#888", marginBottom: 14 }}>📌 All Topics at a Glance</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 8 }}>
          {[
            ["👄", "Oral Cavity", "#E94F7C", "4 tooth surfaces · 2 divisions"],
            ["🗺️", "Oral Cavity Landmarks", "#4A90D9", "Frenum · Rugae · Tuberosity · Uvula"],
            ["🏛️", "Palate", "#00B894", "Hard palate · Soft palate · Uvula"],
            ["👅", "Tongue", "#7B61FF", "Dorsal · Ventral · 4 papillae types"],
            ["💧", "Salivary Glands", "#F39C12", "Parotid · Submandibular · Sublingual"],
            ["💀", "Bones of the Head", "#E17055", "Cranium (8) · Face (14 bones)"],
            ["🦷", "Maxilla", "#6C5CE7", "4 processes · Alveolar process key"],
            ["🦴", "Mandible & TMJ", "#D63031", "Condyle · Coronoid · Ramus · Body"],
            ["💪", "Muscles of Mastication", "#00B894", "4 muscles · 5 movements · CN V3"],
            ["⚡", "Nerves (Trigeminal)", "#4A90D9", "Maxillary V2 · Mandibular V3"],
            ["🩸", "Circulation", "#636E72", "External carotid · Jugular veins"],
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
        Detailed notes from full transcript + 20-slide PDF · Head & Neck Anatomy
      </div>
    </div>
  );
}

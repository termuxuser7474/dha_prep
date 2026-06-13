import { Link } from "react-router-dom";
import { BookOpen, Lock, PlayCircle, Award, CheckCircle2 } from "lucide-react";

export default function Home() {
  // Generate 20 lectures
  const lectures = Array.from({ length: 20 }, (_, i) => {
    const num = i + 1;
    if (num === 1) {
      return { id: num, title: "Introduction: Duties of a Dental Assistant", status: "active", icon: <PlayCircle size={24} className="text-amber-400" /> };
    }
    if (num === 2) {
      return { id: num, title: "Head & Neck Anatomy", status: "active", icon: <PlayCircle size={24} className="text-amber-400" /> };
    }
    if (num === 3) {
      return { id: num, title: "Tooth Numbering & Surfaces", status: "active", icon: <PlayCircle size={24} className="text-amber-400" /> };
    }
    if (num === 4) {
      return { id: num, title: "Dental Charting", status: "active", icon: <PlayCircle size={24} className="text-amber-400" /> };
    }
    return { id: num, title: `Lecture ${num}: Coming Soon`, status: "locked", icon: <Lock size={20} className="text-gray-600" /> };
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#f0f0f0",
      padding: "40px 20px 80px",
    }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {/* Dashboard Header */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ 
            display: "inline-flex", alignItems: "center", gap: 10, 
            background: "rgba(255,255,255,0.05)", padding: "10px 24px", 
            borderRadius: 50, border: "1px solid rgba(255,255,255,0.1)",
            marginBottom: 24
          }}>
            <Award size={20} color="#ffd200" />
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#ddd" }}>
              Gulf Countries Certification
            </span>
          </div>
          
          <h1 style={{
            fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 900, margin: "0 0 16px",
            background: "linear-gradient(90deg, #00C9FF 0%, #92FE9D 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.2,
          }}>
            DHA Dental Assistant
            <br />Exam Prep Masterclass
          </h1>
          <p style={{ fontSize: 18, color: "#aaa", maxWidth: 600, margin: "0 auto", lineHeight: 1.6 }}>
            Comprehensive notes, quick-fire facts, and exam focus points to help you ace your certification.
          </p>
        </div>

        {/* Progress Stats */}
        <div style={{ 
          display: "flex", gap: 20, marginBottom: 40, flexWrap: "wrap",
          background: "rgba(255,255,255,0.03)", padding: 24, borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Course Progress</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 10, overflow: "hidden" }}>
                <div style={{ width: "20%", height: "100%", background: "linear-gradient(90deg, #00C9FF, #92FE9D)", borderRadius: 10 }} />
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>4/20</div>
            </div>
          </div>
          <div style={{ width: 1, background: "rgba(255,255,255,0.1)" }} />
          <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#fff" }}>20</div>
              <div style={{ fontSize: 12, color: "#888", textTransform: "uppercase" }}>Lectures</div>
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#ffd200" }}>500+</div>
              <div style={{ fontSize: 12, color: "#888", textTransform: "uppercase" }}>Exam Points</div>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {lectures.map((lec) => {
            const isActive = lec.status === "active";
            
            const CardContent = (
              <div style={{
                background: isActive ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                border: `1px solid ${isActive ? "rgba(0, 201, 255, 0.3)" : "rgba(255,255,255,0.05)"}`,
                borderRadius: 16, padding: 24, height: "100%",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: isActive ? "pointer" : "not-allowed",
                display: "flex", flexDirection: "column",
                position: "relative", overflow: "hidden",
                boxShadow: isActive ? "0 10px 30px -10px rgba(0, 201, 255, 0.2)" : "none",
                transform: isActive ? "translateY(0)" : "none"
              }}
              onMouseEnter={(e) => {
                if(isActive) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.border = "1px solid rgba(0, 201, 255, 0.6)";
                }
              }}
              onMouseLeave={(e) => {
                if(isActive) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.border = "1px solid rgba(0, 201, 255, 0.3)";
                }
              }}
              >
                {/* Number Badge */}
                <div style={{ 
                  position: "absolute", top: -15, right: -15, fontSize: 80, 
                  fontWeight: 900, color: isActive ? "rgba(0, 201, 255, 0.05)" : "rgba(255,255,255,0.02)",
                  lineHeight: 1, zIndex: 0
                }}>
                  {lec.id}
                </div>
                
                <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div style={{ 
                    width: 48, height: 48, borderRadius: 14, 
                    background: isActive ? "rgba(0, 201, 255, 0.1)" : "rgba(255,255,255,0.03)",
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    {lec.icon}
                  </div>
                  {isActive && (
                    <div style={{ 
                      fontSize: 11, fontWeight: 700, padding: "4px 10px", 
                      background: "rgba(146, 254, 157, 0.2)", color: "#92FE9D", 
                      borderRadius: 20, display: "flex", alignItems: "center", gap: 4
                    }}>
                      <CheckCircle2 size={12} /> Available
                    </div>
                  )}
                </div>

                <h3 style={{ 
                  fontSize: 18, fontWeight: 700, color: isActive ? "#fff" : "#666", 
                  margin: "0 0 12px", lineHeight: 1.4, position: "relative", zIndex: 1 
                }}>
                  {lec.title}
                </h3>
                
                <div style={{ marginTop: "auto", position: "relative", zIndex: 1 }}>
                  {isActive ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#00C9FF", fontSize: 14, fontWeight: 600 }}>
                      <BookOpen size={16} /> Open Lecture Notes
                    </div>
                  ) : (
                    <div style={{ fontSize: 13, color: "#555" }}>
                      Locked Module
                    </div>
                  )}
                </div>
              </div>
            );

            return isActive ? (
              <Link key={lec.id} to={`/lecture/${lec.id}`} style={{ textDecoration: "none" }}>
                {CardContent}
              </Link>
            ) : (
              <div key={lec.id}>{CardContent}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

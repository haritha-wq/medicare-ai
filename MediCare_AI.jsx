import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#0F6E56",
  primaryLight: "#1D9E75",
  primaryBg: "#E1F5EE",
  accent: "#185FA5",
  accentBg: "#E6F1FB",
  danger: "#A32D2D",
  dangerBg: "#FCEBEB",
  warning: "#854F0B",
  warningBg: "#FAEEDA",
  text: "#2C2C2A",
  textMuted: "#5F5E5A",
  border: "rgba(0,0,0,0.12)",
  surface: "#F1EFE8",
};

const HOSPITALS = [
  { id: 1, name: "Apollo Hospitals", specialty: "Cardiology & Oncology", distance: "1.2 km", rating: 4.8, beds: 23, emergency: true, lat: 12.9352, lng: 77.6245, phone: "+91-80-2630-4050", wait: "15 min", type: "Multi-specialty" },
  { id: 2, name: "Manipal Hospital", specialty: "Neurology & Orthopedics", distance: "2.7 km", rating: 4.6, beds: 8, emergency: true, lat: 12.9578, lng: 77.6472, phone: "+91-80-2502-4444", wait: "30 min", type: "Super-specialty" },
  { id: 3, name: "Narayana Health", specialty: "Cardiac Surgery & Pediatrics", distance: "3.4 km", rating: 4.7, beds: 45, emergency: true, lat: 12.9016, lng: 77.6098, phone: "+91-80-7122-2000", wait: "20 min", type: "Multi-specialty" },
  { id: 4, name: "Fortis Hospital", specialty: "Nephrology & Transplant", distance: "4.1 km", rating: 4.5, beds: 0, emergency: false, lat: 12.9698, lng: 77.7499, phone: "+91-80-6621-4444", wait: "45 min", type: "Multi-specialty" },
  { id: 5, name: "Columbia Asia", specialty: "Gastroenterology & Endoscopy", distance: "5.8 km", rating: 4.4, beds: 12, emergency: false, lat: 12.9254, lng: 77.6730, phone: "+91-80-3989-9969", wait: "25 min", type: "General" },
];

const DOCTORS = [
  { id: 1, name: "Dr. Priya Sharma", specialty: "Cardiologist", hospital: "Apollo Hospitals", rating: 4.9, exp: "15 yrs", available: true, next: "Today 3:00 PM", fee: "₹800", img: "PS" },
  { id: 2, name: "Dr. Ramesh Nair", specialty: "Neurologist", hospital: "Manipal Hospital", rating: 4.7, exp: "12 yrs", available: true, next: "Today 5:30 PM", fee: "₹1,000", img: "RN" },
  { id: 3, name: "Dr. Ananya Verma", specialty: "Pediatrician", hospital: "Narayana Health", rating: 4.8, exp: "10 yrs", available: false, next: "Tomorrow 10:00 AM", fee: "₹600", img: "AV" },
  { id: 4, name: "Dr. Vikram Patel", specialty: "Orthopedic Surgeon", hospital: "Fortis Hospital", rating: 4.6, exp: "18 yrs", available: true, next: "Today 4:00 PM", fee: "₹1,200", img: "VP" },
  { id: 5, name: "Dr. Lakshmi Iyer", specialty: "Dermatologist", hospital: "Columbia Asia", rating: 4.5, exp: "8 yrs", available: true, next: "Today 6:00 PM", fee: "₹500", img: "LI" },
  { id: 6, name: "Dr. Arjun Menon", specialty: "Gastroenterologist", hospital: "Apollo Hospitals", rating: 4.8, exp: "14 yrs", available: false, next: "Tomorrow 9:00 AM", fee: "₹900", img: "AM" },
];

const MEDICATIONS = [
  { name: "Metformin 500mg", frequency: "Twice daily", time: "8:00 AM / 8:00 PM", remaining: 12, prescribed: "Dr. Priya Sharma", condition: "Diabetes" },
  { name: "Amlodipine 5mg", frequency: "Once daily", time: "9:00 AM", remaining: 3, prescribed: "Dr. Ramesh Nair", condition: "Hypertension" },
  { name: "Vitamin D3 60K", frequency: "Weekly", time: "Sunday Morning", remaining: 8, prescribed: "Dr. Ananya Verma", condition: "Deficiency" },
];

const RECORDS = [
  { id: 1, date: "Mar 15, 2025", type: "Blood Test", doctor: "Dr. Priya Sharma", hospital: "Apollo", result: "Glucose: 142 mg/dL · HbA1c: 7.2%", status: "Reviewed", icon: "ti-test-pipe" },
  { id: 2, date: "Feb 2, 2025", type: "ECG", doctor: "Dr. Ramesh Nair", hospital: "Manipal", result: "Normal sinus rhythm · PR 162ms", status: "Normal", icon: "ti-activity" },
  { id: 3, date: "Jan 10, 2025", type: "MRI Brain", doctor: "Dr. Vikram Patel", hospital: "Fortis", result: "No abnormality detected", status: "Normal", icon: "ti-brain" },
  { id: 4, date: "Dec 5, 2024", type: "Chest X-Ray", doctor: "Dr. Arjun Menon", hospital: "Apollo", result: "Clear lung fields bilaterally", status: "Normal", icon: "ti-lungs" },
];

const VITALS = [
  { label: "Blood Pressure", value: "128/82", unit: "mmHg", status: "warning", trend: "↑", icon: "ti-heart-rate-monitor" },
  { label: "Blood Sugar", value: "142", unit: "mg/dL", status: "warning", trend: "→", icon: "ti-droplet" },
  { label: "Heart Rate", value: "72", unit: "bpm", status: "success", trend: "↓", icon: "ti-heartbeat" },
  { label: "BMI", value: "24.8", unit: "kg/m²", status: "success", trend: "→", icon: "ti-scale" },
  { label: "SpO2", value: "98", unit: "%", status: "success", trend: "→", icon: "ti-lungs" },
  { label: "Temperature", value: "98.6", unit: "°F", status: "success", trend: "→", icon: "ti-thermometer" },
];

const APPOINTMENTS = [
  { doctor: "Dr. Priya Sharma", spec: "Cardiologist", date: "Today", time: "3:00 PM", hospital: "Apollo", type: "Follow-up", avatar: "PS" },
  { doctor: "Dr. Ramesh Nair", spec: "Neurologist", date: "May 14", time: "11:30 AM", hospital: "Manipal", type: "Consultation", avatar: "RN" },
];

const CHAT_INIT = [
  { role: "assistant", text: "Hello! I'm your MediCare AI assistant 🩺 I can help you with symptom analysis, medication information, appointment guidance, and general health queries. How can I assist you today?" }
];

const initProfile = {
  name: "Aryan Kapoor",
  dob: "1988-07-14",
  blood: "B+",
  phone: "+91 98765 43210",
  email: "aryan.kapoor@email.com",
  conditions: ["Type 2 Diabetes", "Hypertension"],
  allergies: ["Penicillin", "Sulfa drugs"],
  emergency: "Meera Kapoor (+91 99887 76655)",
  height: "5'10\"",
  weight: "78 kg",
};

function Avatar({ initials, size = 40, color = COLORS.primary, light = COLORS.primaryBg }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: light, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: size * 0.33, color, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

function Badge({ children, type = "success" }) {
  const map = { success: [COLORS.primaryBg, COLORS.primary], warning: [COLORS.warningBg, COLORS.warning], danger: [COLORS.dangerBg, COLORS.danger], info: [COLORS.accentBg, COLORS.accent] };
  const [bg, fg] = map[type] || map.info;
  return <span style={{ background: bg, color: fg, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 20, whiteSpace: "nowrap" }}>{children}</span>;
}

function Card({ children, style = {} }) {
  return <div style={{ background: "#fff", border: `0.5px solid ${COLORS.border}`, borderRadius: 16, padding: "1rem 1.25rem", ...style }}>{children}</div>;
}

function NavBtn({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "8px 16px", background: active ? COLORS.primaryBg : "transparent", border: "none", borderRadius: 12, cursor: "pointer", color: active ? COLORS.primary : COLORS.textMuted, fontSize: 10, fontWeight: active ? 500 : 400, transition: "all 0.2s" }}>
      <i className={`ti ${icon}`} style={{ fontSize: 22 }} aria-hidden="true" />
      {label}
    </button>
  );
}

export default function MediCareAI() {
  const [tab, setTab] = useState("home");
  const [chatMessages, setChatMessages] = useState(CHAT_INIT);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [profile, setProfile] = useState(initProfile);
  const [editProfile, setEditProfile] = useState(false);
  const [hospFilter, setHospFilter] = useState("All");
  const [docFilter, setDocFilter] = useState("All");
  const [showBooking, setShowBooking] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages]);

  async function sendChat() {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages(m => [...m, { role: "user", text: userMsg }]);
    setChatLoading(true);
    try {
      const context = `You are MediCare AI, a helpful medical assistant app. The user's profile: Name: ${profile.name}, Blood: ${profile.blood}, Conditions: ${profile.conditions.join(", ")}, Allergies: ${profile.allergies.join(", ")}. 
      Keep responses concise (2-3 sentences max), helpful, and medically responsible. Always recommend consulting a doctor for serious concerns. Do not use markdown, asterisks, or special formatting — plain text only.`;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: context,
          messages: [
            ...chatMessages.filter(m => m.role !== "assistant" || chatMessages.indexOf(m) > 0).map(m => ({ role: m.role, content: m.text })),
            { role: "user", content: userMsg }
          ]
        })
      });
      const data = await res.json();
      const reply = data.content?.find(b => b.type === "text")?.text || "I couldn't process that. Please try again.";
      setChatMessages(m => [...m, { role: "assistant", text: reply }]);
    } catch {
      setChatMessages(m => [...m, { role: "assistant", text: "Sorry, I'm having trouble connecting. Please check your connection and try again." }]);
    }
    setChatLoading(false);
  }

  const specialties = ["All", ...new Set(HOSPITALS.map(h => h.type))];
  const docSpecs = ["All", ...new Set(DOCTORS.map(d => d.specialty))];
  const filteredHosp = hospFilter === "All" ? HOSPITALS : HOSPITALS.filter(h => h.type === hospFilter);
  const filteredDocs = docFilter === "All" ? DOCTORS : DOCTORS.filter(d => d.specialty === docFilter);

  return (
    <div style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", maxWidth: 680, margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F8FAF9" }}>
      {/* Header */}
      <div style={{ background: COLORS.primary, padding: "16px 20px 12px", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 10, padding: "6px 10px" }}>
              <i className="ti ti-heart-plus" style={{ fontSize: 20 }} aria-hidden="true" />
            </div>
            <div>
              <div style={{ fontWeight: 500, fontSize: 18 }}>MediCare AI</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>Your Personal Health Assistant</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setTab("chat")} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: 8, padding: "6px 12px", color: "#fff", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              <i className="ti ti-robot" style={{ fontSize: 14 }} aria-hidden="true" /> AI Chat
            </button>
            <Avatar initials="AK" size={36} color={COLORS.primary} light="rgba(255,255,255,0.9)" />
          </div>
        </div>
      </div>

      {/* Emergency Banner */}
      <div style={{ background: "#A32D2D", color: "#fff", padding: "8px 20px", display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
        <i className="ti ti-ambulance" style={{ fontSize: 18 }} aria-hidden="true" />
        <span>Emergency? Call <strong>108</strong> · Nearest ER: Apollo Hospitals (1.2 km)</span>
        <a href="tel:108" style={{ marginLeft: "auto", background: "rgba(255,255,255,0.2)", color: "#fff", padding: "4px 12px", borderRadius: 20, textDecoration: "none", fontSize: 12, fontWeight: 500 }}>Call Now</a>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 80px" }}>

        {/* HOME TAB */}
        {tab === "home" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Welcome */}
            <div style={{ background: `linear-gradient(135deg, ${COLORS.primary} 0%, #1D9E75 100%)`, borderRadius: 16, padding: "16px 20px", color: "#fff" }}>
              <div style={{ fontSize: 13, opacity: 0.85 }}>Good afternoon,</div>
              <div style={{ fontSize: 20, fontWeight: 500 }}>{profile.name} 👋</div>
              <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>Blood Group: {profile.blood} · Last checkup: Mar 15</div>
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button onClick={() => setTab("hospitals")} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 8, padding: "8px 14px", color: "#fff", fontSize: 12, cursor: "pointer" }}>Find Hospital</button>
                <button onClick={() => setTab("doctors")} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 8, padding: "8px 14px", color: "#fff", fontSize: 12, cursor: "pointer" }}>Book Doctor</button>
              </div>
            </div>

            {/* Vitals */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 10 }}>Today's Vitals</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {VITALS.map(v => (
                  <Card key={v.label} style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <i className={`ti ${v.icon}`} style={{ fontSize: 16, color: v.status === "success" ? COLORS.primary : COLORS.warning }} aria-hidden="true" />
                      <span style={{ fontSize: 12, color: v.status === "success" ? COLORS.primary : COLORS.warning }}>{v.trend}</span>
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 500, color: COLORS.text, marginTop: 6 }}>{v.value}</div>
                    <div style={{ fontSize: 10, color: COLORS.textMuted }}>{v.unit}</div>
                    <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 2 }}>{v.label}</div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Medications */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
                <span>Medications</span>
                <span style={{ fontSize: 12, color: COLORS.primary, cursor: "pointer" }}>View all</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {MEDICATIONS.map(m => (
                  <Card key={m.name} style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <div style={{ background: COLORS.primaryBg, borderRadius: 10, padding: "8px", color: COLORS.primary }}>
                          <i className="ti ti-pill" style={{ fontSize: 18 }} aria-hidden="true" />
                        </div>
                        <div>
                          <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.text }}>{m.name}</div>
                          <div style={{ fontSize: 11, color: COLORS.textMuted }}>{m.frequency} · {m.time}</div>
                          <div style={{ fontSize: 11, color: COLORS.textMuted }}>{m.condition}</div>
                        </div>
                      </div>
                      <Badge type={m.remaining <= 5 ? "danger" : "success"}>{m.remaining} left</Badge>
                    </div>
                    {m.remaining <= 5 && (
                      <div style={{ marginTop: 8, background: COLORS.dangerBg, borderRadius: 8, padding: "6px 10px", fontSize: 11, color: COLORS.danger, display: "flex", alignItems: "center", gap: 6 }}>
                        <i className="ti ti-alert-triangle" style={{ fontSize: 13 }} aria-hidden="true" /> Refill soon — only {m.remaining} pills remaining
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 10 }}>Upcoming Appointments</div>
              {APPOINTMENTS.map(a => (
                <Card key={a.doctor} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <Avatar initials={a.avatar} size={44} color={COLORS.accent} light={COLORS.accentBg} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.text }}>{a.doctor}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted }}>{a.spec} · {a.hospital}</div>
                      <div style={{ fontSize: 11, color: COLORS.primary, marginTop: 2 }}><i className="ti ti-calendar" style={{ fontSize: 11 }} aria-hidden="true" /> {a.date} at {a.time} · {a.type}</div>
                    </div>
                    <button style={{ background: COLORS.primaryBg, border: "none", borderRadius: 8, padding: "6px 12px", color: COLORS.primary, fontSize: 11, cursor: "pointer" }}>Reschedule</button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.text, marginBottom: 10 }}>Quick Actions</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { icon: "ti-map-pin", label: "Nearby Hospitals", tab: "hospitals", color: COLORS.primary },
                  { icon: "ti-stethoscope", label: "Find Doctors", tab: "doctors", color: COLORS.accent },
                  { icon: "ti-file-medical", label: "Health Records", tab: "records", color: "#854F0B" },
                  { icon: "ti-user-circle", label: "My Profile", tab: "profile", color: "#3C3489" },
                ].map(q => (
                  <button key={q.label} onClick={() => setTab(q.tab)} style={{ background: "#fff", border: `0.5px solid ${COLORS.border}`, borderRadius: 14, padding: "16px", cursor: "pointer", textAlign: "left", display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ background: q.color + "18", borderRadius: 10, padding: 10, color: q.color }}>
                      <i className={`ti ${q.icon}`} style={{ fontSize: 20 }} aria-hidden="true" />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: COLORS.text }}>{q.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Health Tips */}
            <Card style={{ background: COLORS.accentBg, border: "none" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <i className="ti ti-bulb" style={{ fontSize: 22, color: COLORS.accent, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.accent }}>Today's Health Tip</div>
                  <div style={{ fontSize: 12, color: COLORS.accent, opacity: 0.85, marginTop: 4, lineHeight: 1.5 }}>Staying hydrated helps manage blood sugar levels. Aim for 8-10 glasses of water daily — especially important with your diabetes management plan.</div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* HOSPITALS TAB */}
        {tab === "hospitals" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 16, fontWeight: 500, color: COLORS.text }}>Nearby Hospitals</div>

            {/* Filter */}
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
              {specialties.map(s => (
                <button key={s} onClick={() => setHospFilter(s)} style={{ background: hospFilter === s ? COLORS.primary : "#fff", color: hospFilter === s ? "#fff" : COLORS.textMuted, border: `0.5px solid ${hospFilter === s ? COLORS.primary : COLORS.border}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>{s}</button>
              ))}
            </div>

            {/* Map placeholder */}
            <Card style={{ height: 160, background: "#E8F5F0", border: "none", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
              <i className="ti ti-map-2" style={{ fontSize: 40, color: COLORS.primary, opacity: 0.5 }} aria-hidden="true" />
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>Map View · Bengaluru, Karnataka</div>
              <div style={{ fontSize: 11, color: COLORS.primary }}>5 hospitals found nearby</div>
            </Card>

            {/* Hospital Cards */}
            {filteredHosp.map(h => (
              <Card key={h.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14, color: COLORS.text }}>{h.name}</div>
                    <div style={{ fontSize: 11, color: COLORS.primary, marginTop: 2 }}>{h.specialty}</div>
                    <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4, display: "flex", gap: 12 }}>
                      <span><i className="ti ti-map-pin" style={{ fontSize: 11 }} aria-hidden="true" /> {h.distance}</span>
                      <span><i className="ti ti-star" style={{ fontSize: 11 }} aria-hidden="true" /> {h.rating}</span>
                      <span><i className="ti ti-clock" style={{ fontSize: 11 }} aria-hidden="true" /> ~{h.wait}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    {h.emergency && <Badge type="danger">Emergency</Badge>}
                    <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4 }}>{h.beds > 0 ? `${h.beds} beds` : "Full"}</div>
                  </div>
                </div>
                <div style={{ borderTop: `0.5px solid ${COLORS.border}`, marginTop: 10, paddingTop: 10, display: "flex", gap: 8 }}>
                  <button style={{ flex: 1, background: COLORS.primaryBg, border: "none", borderRadius: 8, padding: "8px", color: COLORS.primary, fontSize: 12, cursor: "pointer" }}>
                    <i className="ti ti-route" style={{ fontSize: 12 }} aria-hidden="true" /> Directions
                  </button>
                  <button style={{ flex: 1, background: COLORS.accentBg, border: "none", borderRadius: 8, padding: "8px", color: COLORS.accent, fontSize: 12, cursor: "pointer" }}>
                    <i className="ti ti-phone" style={{ fontSize: 12 }} aria-hidden="true" /> {h.phone}
                  </button>
                  <button style={{ flex: 1, background: COLORS.primaryBg, border: "none", borderRadius: 8, padding: "8px", color: COLORS.primary, fontSize: 12, cursor: "pointer" }}>
                    <i className="ti ti-calendar-plus" style={{ fontSize: 12 }} aria-hidden="true" /> Book
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* DOCTORS TAB */}
        {tab === "doctors" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 16, fontWeight: 500, color: COLORS.text }}>Find Doctors</div>

            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
              {docSpecs.map(s => (
                <button key={s} onClick={() => setDocFilter(s)} style={{ background: docFilter === s ? COLORS.primary : "#fff", color: docFilter === s ? "#fff" : COLORS.textMuted, border: `0.5px solid ${docFilter === s ? COLORS.primary : COLORS.border}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>{s}</button>
              ))}
            </div>

            {showBooking && !bookingConfirmed && (
              <Card style={{ border: `2px solid ${COLORS.primary}` }}>
                <div style={{ fontWeight: 500, fontSize: 14, color: COLORS.text, marginBottom: 12 }}>Book Appointment</div>
                <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 8 }}>Dr. {showBooking.name}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
                  {["Today 3:00 PM", "Today 5:30 PM", "Tomorrow 10:00 AM", "Tomorrow 2:00 PM"].map(t => (
                    <button key={t} style={{ background: COLORS.primaryBg, border: `0.5px solid ${COLORS.primary}`, borderRadius: 8, padding: "10px", fontSize: 12, color: COLORS.primary, cursor: "pointer" }}>{t}</button>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => { setBookingConfirmed(true); setTimeout(() => { setBookingConfirmed(false); setShowBooking(null); }, 3000); }} style={{ flex: 1, background: COLORS.primary, border: "none", borderRadius: 8, padding: "10px", color: "#fff", fontSize: 13, cursor: "pointer" }}>Confirm Booking</button>
                  <button onClick={() => setShowBooking(null)} style={{ background: "#fff", border: `0.5px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 16px", fontSize: 13, cursor: "pointer", color: COLORS.textMuted }}>Cancel</button>
                </div>
              </Card>
            )}

            {bookingConfirmed && (
              <Card style={{ background: COLORS.primaryBg, border: "none", textAlign: "center" }}>
                <i className="ti ti-circle-check" style={{ fontSize: 32, color: COLORS.primary }} aria-hidden="true" />
                <div style={{ fontWeight: 500, color: COLORS.primary, marginTop: 8 }}>Appointment Confirmed!</div>
                <div style={{ fontSize: 12, color: COLORS.primary, opacity: 0.8, marginTop: 4 }}>You'll receive a reminder 30 min before</div>
              </Card>
            )}

            {filteredDocs.map(d => (
              <Card key={d.id}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <Avatar initials={d.img} size={48} color={COLORS.accent} light={COLORS.accentBg} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 14, color: COLORS.text }}>{d.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.primary }}>{d.specialty}</div>
                        <div style={{ fontSize: 11, color: COLORS.textMuted }}>{d.hospital} · {d.exp}</div>
                      </div>
                      <Badge type={d.available ? "success" : "warning"}>{d.available ? "Available" : "Busy"}</Badge>
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 11, color: COLORS.textMuted }}>
                      <span>⭐ {d.rating}</span>
                      <span>Next: {d.next}</span>
                      <span style={{ color: COLORS.text, fontWeight: 500 }}>{d.fee}</span>
                    </div>
                    <button onClick={() => { setShowBooking(d); setBookingConfirmed(false); }} style={{ marginTop: 10, width: "100%", background: d.available ? COLORS.primary : COLORS.surface, border: "none", borderRadius: 8, padding: "8px", color: d.available ? "#fff" : COLORS.textMuted, fontSize: 12, cursor: "pointer" }}>
                      {d.available ? "Book Appointment" : "Join Waitlist"}
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* RECORDS TAB */}
        {tab === "records" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: COLORS.text }}>Health Records</div>
              <button style={{ background: COLORS.primary, border: "none", borderRadius: 8, padding: "8px 14px", color: "#fff", fontSize: 12, cursor: "pointer" }}>
                <i className="ti ti-upload" style={{ fontSize: 12 }} aria-hidden="true" /> Upload
              </button>
            </div>

            {/* Summary Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[{ label: "Reports", value: "24", icon: "ti-file-medical" }, { label: "Prescriptions", value: "8", icon: "ti-prescription" }, { label: "Doctors", value: "6", icon: "ti-stethoscope" }].map(s => (
                <Card key={s.label} style={{ padding: "12px", textAlign: "center" }}>
                  <i className={`ti ${s.icon}`} style={{ fontSize: 20, color: COLORS.primary }} aria-hidden="true" />
                  <div style={{ fontWeight: 500, fontSize: 20, marginTop: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted }}>{s.label}</div>
                </Card>
              ))}
            </div>

            {activeRecord && (
              <Card style={{ border: `2px solid ${COLORS.primary}` }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontWeight: 500, fontSize: 14, color: COLORS.text }}>{activeRecord.type}</div>
                  <button onClick={() => setActiveRecord(null)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.textMuted }}><i className="ti ti-x" style={{ fontSize: 16 }} aria-hidden="true" /></button>
                </div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{activeRecord.date} · {activeRecord.doctor} · {activeRecord.hospital}</div>
                <div style={{ fontSize: 13, color: COLORS.text, marginTop: 10, padding: "10px", background: COLORS.surface, borderRadius: 8 }}>{activeRecord.result}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <button style={{ flex: 1, background: COLORS.primaryBg, border: "none", borderRadius: 8, padding: "8px", color: COLORS.primary, fontSize: 12, cursor: "pointer" }}>
                    <i className="ti ti-download" style={{ fontSize: 12 }} aria-hidden="true" /> Download PDF
                  </button>
                  <button onClick={() => { setTab("chat"); setChatInput(`Explain my ${activeRecord.type} result: ${activeRecord.result}`); }} style={{ flex: 1, background: COLORS.accentBg, border: "none", borderRadius: 8, padding: "8px", color: COLORS.accent, fontSize: 12, cursor: "pointer" }}>
                    <i className="ti ti-robot" style={{ fontSize: 12 }} aria-hidden="true" /> Ask AI
                  </button>
                </div>
              </Card>
            )}

            {RECORDS.map(r => (
              <Card key={r.id} style={{ cursor: "pointer" }} onClick={() => setActiveRecord(r)}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ background: COLORS.primaryBg, borderRadius: 10, padding: "10px", color: COLORS.primary }}>
                    <i className={`ti ${r.icon}`} style={{ fontSize: 20 }} aria-hidden="true" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.text }}>{r.type}</div>
                      <Badge type={r.status === "Normal" || r.status === "Reviewed" ? "success" : "warning"}>{r.status}</Badge>
                    </div>
                    <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{r.doctor} · {r.hospital}</div>
                    <div style={{ fontSize: 11, color: COLORS.textMuted }}>{r.date}</div>
                    <div style={{ fontSize: 12, color: COLORS.text, marginTop: 6, background: COLORS.surface, borderRadius: 6, padding: "4px 8px" }}>{r.result}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* CHAT TAB */}
        {tab === "chat" && (
          <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 240px)", minHeight: 400 }}>
            <div style={{ fontSize: 16, fontWeight: 500, color: COLORS.text, marginBottom: 12 }}>AI Health Assistant</div>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, paddingBottom: 8 }}>
              {chatMessages.map((m, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-end", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
                  {m.role === "assistant" && (
                    <div style={{ background: COLORS.primaryBg, borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.primary, flexShrink: 0 }}>
                      <i className="ti ti-robot" style={{ fontSize: 16 }} aria-hidden="true" />
                    </div>
                  )}
                  <div style={{ maxWidth: "75%", background: m.role === "user" ? COLORS.primary : "#fff", color: m.role === "user" ? "#fff" : COLORS.text, borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", padding: "10px 14px", fontSize: 13, lineHeight: 1.5, border: m.role === "assistant" ? `0.5px solid ${COLORS.border}` : "none" }}>
                    {m.text}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                  <div style={{ background: COLORS.primaryBg, borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.primary }}>
                    <i className="ti ti-robot" style={{ fontSize: 16 }} aria-hidden="true" />
                  </div>
                  <div style={{ background: "#fff", border: `0.5px solid ${COLORS.border}`, borderRadius: "16px 16px 16px 4px", padding: "12px 16px", fontSize: 13, color: COLORS.textMuted }}>
                    Analyzing...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            {/* Quick Prompts */}
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 8 }}>
              {["Explain my blood sugar levels", "Side effects of Metformin?", "When should I go to ER?", "Healthy diet for diabetes"].map(q => (
                <button key={q} onClick={() => setChatInput(q)} style={{ background: COLORS.primaryBg, border: "none", borderRadius: 20, padding: "6px 12px", fontSize: 11, color: COLORS.primary, cursor: "pointer", whiteSpace: "nowrap" }}>{q}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Ask me anything about your health..." style={{ flex: 1, padding: "10px 14px", borderRadius: 12, border: `1px solid ${COLORS.border}`, fontSize: 13, outline: "none", background: "#fff" }} />
              <button onClick={sendChat} disabled={chatLoading} style={{ background: COLORS.primary, border: "none", borderRadius: 12, padding: "10px 16px", color: "#fff", cursor: "pointer", fontSize: 18 }}>
                <i className="ti ti-send" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {tab === "profile" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: COLORS.text }}>My Health Profile</div>
              <button onClick={() => setEditProfile(e => !e)} style={{ background: editProfile ? COLORS.primary : COLORS.primaryBg, border: "none", borderRadius: 8, padding: "8px 14px", color: editProfile ? "#fff" : COLORS.primary, fontSize: 12, cursor: "pointer" }}>
                {editProfile ? "Save Profile" : "Edit Profile"}
              </button>
            </div>

            {/* Profile Card */}
            <Card>
              <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                <Avatar initials="AK" size={64} color={COLORS.primary} light={COLORS.primaryBg} />
                <div>
                  <div style={{ fontWeight: 500, fontSize: 18, color: COLORS.text }}>{profile.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted }}>DOB: {new Date(profile.dob).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                    <Badge type="danger">Blood: {profile.blood}</Badge>
                    <Badge type="info">{profile.height} · {profile.weight}</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Contact Info */}
            <Card>
              <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.text, marginBottom: 10 }}>Contact Information</div>
              {[{ label: "Phone", value: profile.phone, icon: "ti-phone" }, { label: "Email", value: profile.email, icon: "ti-mail" }, { label: "Emergency", value: profile.emergency, icon: "ti-emergency-bed" }].map(f => (
                <div key={f.label} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0", borderBottom: `0.5px solid ${COLORS.border}` }}>
                  <i className={`ti ${f.icon}`} style={{ fontSize: 16, color: COLORS.primary }} aria-hidden="true" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 10, color: COLORS.textMuted }}>{f.label}</div>
                    <div style={{ fontSize: 13, color: COLORS.text }}>{f.value}</div>
                  </div>
                </div>
              ))}
            </Card>

            {/* Medical Info */}
            <Card>
              <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.text, marginBottom: 10 }}>Medical Information</div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>Existing Conditions</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {profile.conditions.map(c => <Badge key={c} type="warning">{c}</Badge>)}
                  {editProfile && <button style={{ background: "none", border: `0.5px dashed ${COLORS.border}`, borderRadius: 20, padding: "2px 10px", fontSize: 11, cursor: "pointer", color: COLORS.textMuted }}>+ Add</button>}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>Allergies</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {profile.allergies.map(a => <Badge key={a} type="danger">{a}</Badge>)}
                  {editProfile && <button style={{ background: "none", border: `0.5px dashed ${COLORS.border}`, borderRadius: 20, padding: "2px 10px", fontSize: 11, cursor: "pointer", color: COLORS.textMuted }}>+ Add</button>}
                </div>
              </div>
            </Card>

            {/* Insurance */}
            <Card style={{ background: "#f5f0ff", border: "none" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <i className="ti ti-shield-check" style={{ fontSize: 28, color: "#3C3489" }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 500, fontSize: 13, color: "#3C3489" }}>Health Insurance</div>
                  <div style={{ fontSize: 12, color: "#534AB7" }}>Star Health · Policy #SH-2024-78456</div>
                  <div style={{ fontSize: 11, color: "#534AB7", opacity: 0.8 }}>Coverage: ₹5,00,000 · Valid till Dec 2025</div>
                </div>
              </div>
            </Card>

            {/* Settings */}
            <Card>
              <div style={{ fontWeight: 500, fontSize: 13, color: COLORS.text, marginBottom: 10 }}>Settings & Preferences</div>
              {[
                { label: "Medication Reminders", desc: "Daily alerts for your medicines", icon: "ti-bell" },
                { label: "Appointment Reminders", desc: "30 min before appointments", icon: "ti-calendar" },
                { label: "Share Records with Doctor", desc: "Auto-share during consultations", icon: "ti-share" },
                { label: "Health Tips", desc: "Daily personalized health tips", icon: "ti-bulb" },
              ].map(s => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `0.5px solid ${COLORS.border}` }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <i className={`ti ${s.icon}`} style={{ fontSize: 16, color: COLORS.primary }} aria-hidden="true" />
                    <div>
                      <div style={{ fontSize: 13, color: COLORS.text }}>{s.label}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted }}>{s.desc}</div>
                    </div>
                  </div>
                  <div style={{ width: 36, height: 20, borderRadius: 10, background: COLORS.primary, position: "relative", cursor: "pointer" }}>
                    <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, right: 2 }} />
                  </div>
                </div>
              ))}
            </Card>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 680, background: "#fff", borderTop: `0.5px solid ${COLORS.border}`, padding: "8px 0 12px", display: "flex", justifyContent: "space-around" }}>
        <NavBtn icon="ti-home" label="Home" active={tab === "home"} onClick={() => setTab("home")} />
        <NavBtn icon="ti-building-hospital" label="Hospitals" active={tab === "hospitals"} onClick={() => setTab("hospitals")} />
        <NavBtn icon="ti-stethoscope" label="Doctors" active={tab === "doctors"} onClick={() => setTab("doctors")} />
        <NavBtn icon="ti-file-medical" label="Records" active={tab === "records"} onClick={() => setTab("records")} />
        <NavBtn icon="ti-robot" label="AI Chat" active={tab === "chat"} onClick={() => setTab("chat")} />
        <NavBtn icon="ti-user-circle" label="Profile" active={tab === "profile"} onClick={() => setTab("profile")} />
      </div>
    </div>
  );
}

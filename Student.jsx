import { useState } from "react";

// ============================================================
// STYLES
// ============================================================
const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body { font-family: 'Inter', sans-serif; background: #0F1B2D; color: #fff; }

/* ── SIDEBAR ── */
.sidebar {
  position: fixed; top: 0; left: 0; height: 100vh; width: 240px;
  background: #111f33; border-right: 1px solid rgba(0,194,199,0.12);
  display: flex; flex-direction: column; z-index: 100;
  transition: transform 0.25s ease;
}
.sidebar-logo {
  padding: 24px 20px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.sidebar-logo .badge {
  font-size: 10px; font-weight: 700; letter-spacing: 0.18em;
  text-transform: uppercase; color: #00C2C7; margin-bottom: 4px;
}
.sidebar-logo h2 { font-size: 16px; font-weight: 700; color: #fff; }
.sidebar-logo p { font-size: 11px; color: #4a5568; margin-top: 2px; }

.nav-section { padding: 16px 12px 8px; }
.nav-label {
  font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
  text-transform: uppercase; color: #4a5568; padding: 0 8px; margin-bottom: 6px;
}
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 9px; cursor: pointer;
  color: #8B98A9; font-size: 13.5px; font-weight: 500;
  transition: background 0.15s, color 0.15s; margin-bottom: 2px;
  border: none; background: none; width: 100%; text-align: left;
}
.nav-item:hover { background: rgba(255,255,255,0.04); color: #c8d0da; }
.nav-item.active { background: rgba(0,194,199,0.12); color: #00C2C7; font-weight: 600; }
.nav-item svg { flex-shrink: 0; }

.sidebar-footer {
  margin-top: auto; padding: 16px 12px;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.user-chip {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 9px;
}
.avatar {
  width: 34px; height: 34px; border-radius: 50%;
  background: linear-gradient(135deg, #00C2C7, #0077b6);
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; color: #0F1B2D; flex-shrink: 0;
}
.user-info p { font-size: 13px; font-weight: 600; color: #fff; }
.user-info span { font-size: 11px; color: #4a5568; }

/* ── MAIN ── */
.main { margin-left: 240px; min-height: 100vh; padding: 28px 32px; }

.topbar {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 28px;
}
.page-title { font-size: 22px; font-weight: 700; color: #fff; }
.page-sub { font-size: 13px; color: #8B98A9; margin-top: 2px; }
.logout-btn {
  background: rgba(229,72,77,0.1); border: 1px solid rgba(229,72,77,0.25);
  color: #E5484D; padding: 8px 16px; border-radius: 8px;
  font-size: 13px; font-weight: 600; cursor: pointer;
  transition: background 0.15s;
}
.logout-btn:hover { background: rgba(229,72,77,0.2); }

/* ── CARDS ── */
.stats-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px; margin-bottom: 24px;
}
.stat-card {
  background: #162235; border: 1px solid rgba(0,194,199,0.12);
  border-radius: 14px; padding: 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}
.stat-card .label { font-size: 12px; color: #8B98A9; font-weight: 500; margin-bottom: 8px; }
.stat-card .value { font-size: 28px; font-weight: 700; color: #fff; }
.stat-card .sub { font-size: 12px; color: #4a5568; margin-top: 4px; }
.stat-card .accent { color: #00C2C7; }
.stat-card .danger { color: #E5484D; }
.stat-card .warn { color: #f59e0b; }

.section-card {
  background: #162235; border: 1px solid rgba(0,194,199,0.1);
  border-radius: 14px; padding: 22px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3); margin-bottom: 20px;
}
.section-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 18px;
}
.section-title { font-size: 15px; font-weight: 700; color: #fff; }
.section-badge {
  font-size: 11px; font-weight: 600; padding: 3px 10px;
  border-radius: 20px; background: rgba(0,194,199,0.12); color: #00C2C7;
}

/* ── TABLE ── */
table { width: 100%; border-collapse: collapse; }
th {
  text-align: left; font-size: 11px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.08em;
  color: #4a5568; padding: 0 12px 12px;
}
td {
  padding: 12px; font-size: 13.5px; color: #c8d0da;
  border-top: 1px solid rgba(255,255,255,0.05);
}
tr:first-child td { border-top: none; }
tr:hover td { background: rgba(255,255,255,0.02); }

/* ── BADGE ── */
.badge-present { background: rgba(0,194,199,0.12); color: #00C2C7; }
.badge-absent  { background: rgba(229,72,77,0.12);  color: #E5484D; }
.badge-late    { background: rgba(245,158,11,0.12); color: #f59e0b; }
.badge-pass    { background: rgba(34,197,94,0.12);  color: #22c55e; }
.badge-fail    { background: rgba(229,72,77,0.12);  color: #E5484D; }
.badge-paid    { background: rgba(34,197,94,0.12);  color: #22c55e; }
.badge-pending { background: rgba(245,158,11,0.12); color: #f59e0b; }
.status-badge {
  font-size: 11px; font-weight: 600; padding: 3px 10px;
  border-radius: 20px; display: inline-block;
}

/* ── PROGRESS ── */
.progress-bar { height: 6px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 99px; background: #00C2C7; transition: width 0.6s ease; }

/* ── PROFILE ── */
.profile-hero {
  background: linear-gradient(135deg, #111f33, #162235);
  border: 1px solid rgba(0,194,199,0.15); border-radius: 14px;
  padding: 28px; display: flex; align-items: center; gap: 24px;
  margin-bottom: 20px;
}
.profile-avatar {
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, #00C2C7, #0077b6);
  display: flex; align-items: center; justify-content: center;
  font-size: 28px; font-weight: 700; color: #0F1B2D; flex-shrink: 0;
}
.profile-name { font-size: 22px; font-weight: 700; color: #fff; }
.profile-meta { font-size: 13px; color: #8B98A9; margin-top: 4px; }
.profile-cnic { font-size: 12px; color: #4a5568; margin-top: 6px; font-family: monospace; letter-spacing: 0.05em; }

.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.info-item label { font-size: 11px; color: #4a5568; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
.info-item p { font-size: 14px; color: #c8d0da; margin-top: 4px; font-weight: 500; }

/* ── LOGIN PAGE ── */
.login-page {
  min-height: 100vh; display: flex; align-items: center;
  justify-content: center; background: #0F1B2D; padding: 24px;
}
.login-container { width: 100%; max-width: 440px; display: flex; flex-direction: column; align-items: center; gap: 20px; }
.portal-label { font-size: 11px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #00C2C7; }
.form-card {
  width: 100%; background: #162235;
  border: 1px solid rgba(0,194,199,0.2); border-radius: 16px;
  padding: 28px 28px 24px;
  box-shadow: 0 0 0 1px rgba(0,194,199,0.08), 0 8px 32px rgba(0,0,0,0.4);
  animation: fadeSlideIn 0.22s ease;
}
@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}
.card-title { font-size: 19px; font-weight: 700; color: #fff; margin-bottom: 6px; }
.card-subtitle { font-size: 13px; color: #8B98A9; line-height: 1.55; margin-bottom: 24px; }
.field { margin-bottom: 18px; }
.field label { display: block; font-size: 12.5px; font-weight: 600; color: #c8d0da; margin-bottom: 7px; letter-spacing: 0.02em; }
.required { color: #00C2C7; margin-left: 2px; }
.field input {
  width: 100%; background: #0F1B2D;
  border: 1.5px solid rgba(255,255,255,0.1); border-radius: 9px;
  padding: 11px 14px; font-family: 'Inter', sans-serif;
  font-size: 14px; color: #fff; outline: none;
  transition: border-color 0.18s, box-shadow 0.18s;
}
.field input::placeholder { color: #4a5568; }
.field input:focus { border-color: #00C2C7; box-shadow: 0 0 0 3px rgba(0,194,199,0.12); }
.field input.input-error { border-color: #E5484D; box-shadow: 0 0 0 3px rgba(229,72,77,0.1); }
.pw-wrap { position: relative; display: flex; align-items: center; }
.pw-wrap input { padding-right: 44px; }
.eye-btn {
  position: absolute; right: 12px; background: none; border: none;
  color: #8B98A9; cursor: pointer; padding: 4px;
  display: flex; align-items: center; transition: color 0.15s;
}
.eye-btn:hover { color: #00C2C7; }
.err-msg { margin-top: 5px; font-size: 12px; color: #E5484D; font-weight: 500; }
.forgot-link { float: right; font-size: 12px; color: #00C2C7; text-decoration: none; font-weight: 500; }
.submit-btn {
  width: 100%; padding: 12px 20px; background: #00C2C7;
  color: #0F1B2D; border: none; border-radius: 9px;
  font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 700;
  cursor: pointer; margin-top: 6px; letter-spacing: 0.02em;
  transition: background 0.18s, transform 0.12s, box-shadow 0.18s;
}
.submit-btn:hover:not(:disabled) { background: #00d9df; box-shadow: 0 4px 16px rgba(0,194,199,0.35); }
.submit-btn:active { transform: scale(0.98); }
.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.divider { height: 1px; background: rgba(255,255,255,0.07); margin: 20px 0; }
.footer-text { text-align: center; font-size: 12px; color: #4a5568; }

.toast {
  position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
  background: #162235; border: 1px solid rgba(0,194,199,0.3);
  color: #fff; padding: 12px 24px; border-radius: 8px;
  z-index: 9999; font-size: 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  animation: toastIn 0.25s ease;
}
@keyframes toastIn { from { opacity: 0; bottom: 15px; } to { opacity: 1; bottom: 30px; } }

@media (max-width: 768px) {
  .sidebar { transform: translateX(-100%); }
  .main { margin-left: 0; padding: 20px 16px; }
  .info-grid { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
}
`;

// ============================================================
// MOCK DATA
// ============================================================
const student = {
  name: "Ashraf Ali",
  initials: "AR",
  cnic: "42101-1234567-9",
  rollNo: "CC-2024-045",
  course: "Diploma in Computer Science",
  batch: "2024 – Morning",
  phone: "0300-1234567",
  email: "ahmed.raza@email.com",
  dob: "15 March 2005",
  address: "House #12, Block B, Karachi",
  admissionDate: "January 2024",
  status: "Active",
};

const attendance = [
  { subject: "MS Office",        total: 40, present: 38, percent: 95 },
  { subject: "Computer Basics",  total: 36, present: 30, percent: 83 },
  { subject: "Graphic Design",   total: 30, present: 22, percent: 73 },
  { subject: "Web Development",  total: 28, present: 28, percent: 100 },
  { subject: "Typing Skills",    total: 20, present: 15, percent: 75 },
];

const results = [
  { subject: "MS Office",       mid: 22, final: 43, total: 65, grade: "A",  status: "Pass" },
  { subject: "Computer Basics", mid: 18, final: 38, total: 56, grade: "B+", status: "Pass" },
  { subject: "Graphic Design",  mid: 15, final: 29, total: 44, grade: "B",  status: "Pass" },
  { subject: "Web Development", mid: 24, final: 47, total: 71, grade: "A+", status: "Pass" },
  { subject: "Typing Skills",   mid: 10, final: 18, total: 28, grade: "D",  status: "Pass" },
];

const fees = [
  { month: "January 2024",  amount: "Rs. 2,500", due: "10 Jan", paid: "08 Jan", status: "Paid" },
  { month: "February 2024", amount: "Rs. 2,500", due: "10 Feb", paid: "09 Feb", status: "Paid" },
  { month: "March 2024",    amount: "Rs. 2,500", due: "10 Mar", paid: "12 Mar", status: "Paid" },
  { month: "April 2024",    amount: "Rs. 2,500", due: "10 Apr", paid: "—",      status: "Pending" },
  { month: "May 2024",      amount: "Rs. 2,500", due: "10 May", paid: "—",      status: "Pending" },
];

const recentActivity = [
  { text: "Web Development result uploaded",    time: "2 hours ago" },
  { text: "April fee reminder sent",            time: "1 day ago" },
  { text: "Graphic Design attendance updated",  time: "3 days ago" },
  { text: "Mid-term results published",         time: "1 week ago" },
];

// ============================================================
// ICONS
// ============================================================
const Icon = ({ name }) => {
  const icons = {
    dashboard: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    attendance: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    results:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    fee:        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
    profile:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    eye:        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    eyeoff:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
  };
  return icons[name] || null;
};

// ============================================================
// PAGES
// ============================================================
function Dashboard({ setPage }) {
  const totalAtt = Math.round(attendance.reduce((a, b) => a + b.percent, 0) / attendance.length);
  const avgMarks = Math.round(results.reduce((a, b) => a + b.total, 0) / results.length);
  const pendingFees = fees.filter(f => f.status === "Pending").length;

  return (
    <div>
      <div className="topbar">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-sub">Welcome back, {student.name}!</div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Overall Attendance</div>
          <div className="value accent">{totalAtt}%</div>
          <div className="sub">Across all subjects</div>
        </div>
        <div className="stat-card">
          <div className="label">Average Marks</div>
          <div className="value">{avgMarks}<span style={{fontSize:"16px",color:"#4a5568"}}>/75</span></div>
          <div className="sub">Mid + Final combined</div>
        </div>
        <div className="stat-card">
          <div className="label">Pending Fees</div>
          <div className="value danger">{pendingFees}</div>
          <div className="sub">Months overdue</div>
        </div>
        <div className="stat-card">
          <div className="label">Course Status</div>
          <div className="value" style={{fontSize:"18px",paddingTop:"4px",color:"#22c55e"}}>Active</div>
          <div className="sub">{student.course}</div>
        </div>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px"}}>
        <div className="section-card">
          <div className="section-header">
            <span className="section-title">Attendance Summary</span>
            <button onClick={() => setPage("attendance")} style={{background:"none",border:"none",color:"#00C2C7",fontSize:"12px",cursor:"pointer",fontWeight:600}}>View All →</button>
          </div>
          {attendance.map((a, i) => (
            <div key={i} style={{marginBottom:"14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:"6px"}}>
                <span style={{fontSize:"13px",color:"#c8d0da"}}>{a.subject}</span>
                <span style={{fontSize:"13px",fontWeight:600,color: a.percent < 75 ? "#E5484D" : "#00C2C7"}}>{a.percent}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width:`${a.percent}%`, background: a.percent < 75 ? "#E5484D" : "#00C2C7"}} />
              </div>
            </div>
          ))}
        </div>

        <div className="section-card">
          <div className="section-header">
            <span className="section-title">Recent Activity</span>
          </div>
          {recentActivity.map((a, i) => (
            <div key={i} style={{display:"flex",gap:"12px",marginBottom:"16px",alignItems:"flex-start"}}>
              <div style={{width:"8px",height:"8px",borderRadius:"50%",background:"#00C2C7",marginTop:"5px",flexShrink:0}} />
              <div>
                <p style={{fontSize:"13px",color:"#c8d0da"}}>{a.text}</p>
                <span style={{fontSize:"11px",color:"#4a5568"}}>{a.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Attendance() {
  const total = attendance.reduce((a, b) => a + b.total, 0);
  const present = attendance.reduce((a, b) => a + b.present, 0);
  const absent = total - present;

  return (
    <div>
      <div className="topbar">
        <div>
          <div className="page-title">Attendance Record</div>
          <div className="page-sub">Session 2024 — Morning Batch</div>
        </div>
      </div>

      <div className="stats-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
        <div className="stat-card"><div className="label">Total Classes</div><div className="value">{total}</div></div>
        <div className="stat-card"><div className="label">Present</div><div className="value accent">{present}</div></div>
        <div className="stat-card"><div className="label">Absent</div><div className="value danger">{absent}</div></div>
      </div>

      <div className="section-card">
        <div className="section-header">
          <span className="section-title">Subject-wise Attendance</span>
          <span className="section-badge">2024</span>
        </div>
        <table>
          <thead><tr>
            <th>Subject</th><th>Total Classes</th><th>Present</th><th>Absent</th><th>Percentage</th><th>Status</th>
          </tr></thead>
          <tbody>
            {attendance.map((a, i) => (
              <tr key={i}>
                <td style={{fontWeight:500,color:"#fff"}}>{a.subject}</td>
                <td>{a.total}</td>
                <td>{a.present}</td>
                <td>{a.total - a.present}</td>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                    <div className="progress-bar" style={{width:"80px"}}>
                      <div className="progress-fill" style={{width:`${a.percent}%`, background: a.percent < 75 ? "#E5484D" : "#00C2C7"}} />
                    </div>
                    <span style={{fontSize:"13px",color: a.percent < 75 ? "#E5484D" : "#00C2C7",fontWeight:600}}>{a.percent}%</span>
                  </div>
                </td>
                <td><span className={`status-badge ${a.percent >= 75 ? "badge-present" : "badge-absent"}`}>{a.percent >= 75 ? "Good" : "Low"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Results() {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="page-title">Examination Results</div>
          <div className="page-sub">Annual Examination 2024</div>
        </div>
      </div>

      <div className="stats-grid" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
        <div className="stat-card"><div className="label">Total Subjects</div><div className="value">{results.length}</div></div>
        <div className="stat-card"><div className="label">Passed</div><div className="value accent">{results.filter(r=>r.status==="Pass").length}</div></div>
        <div className="stat-card"><div className="label">Failed</div><div className="value danger">{results.filter(r=>r.status==="Fail").length}</div></div>
        <div className="stat-card"><div className="label">Avg Marks</div><div className="value">{Math.round(results.reduce((a,b)=>a+b.total,0)/results.length)}</div><div className="sub">out of 75</div></div>
      </div>

      <div className="section-card">
        <div className="section-header">
          <span className="section-title">Subject-wise Results</span>
          <span className="section-badge">2024</span>
        </div>
        <table>
          <thead><tr>
            <th>Subject</th><th>Mid-Term (25)</th><th>Final (50)</th><th>Total (75)</th><th>Grade</th><th>Status</th>
          </tr></thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td style={{fontWeight:500,color:"#fff"}}>{r.subject}</td>
                <td>{r.mid}</td>
                <td>{r.final}</td>
                <td style={{fontWeight:700,color:"#fff"}}>{r.total}</td>
                <td><span style={{fontWeight:700,color:"#00C2C7"}}>{r.grade}</span></td>
                <td><span className={`status-badge ${r.status==="Pass" ? "badge-pass" : "badge-fail"}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FeeStatus() {
  const paid = fees.filter(f => f.status === "Paid").length;
  const pending = fees.filter(f => f.status === "Pending").length;
  const total = fees.reduce((a,_) => a + 2500, 0);
  const paidAmt = paid * 2500;

  return (
    <div>
      <div className="topbar">
        <div>
          <div className="page-title">Fee Status</div>
          <div className="page-sub">Session 2024 — Monthly Fee Records</div>
        </div>
      </div>

      <div className="stats-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
        <div className="stat-card"><div className="label">Total Fee</div><div className="value" style={{fontSize:"20px"}}>Rs. {total.toLocaleString()}</div></div>
        <div className="stat-card"><div className="label">Paid</div><div className="value accent" style={{fontSize:"20px"}}>Rs. {paidAmt.toLocaleString()}</div></div>
        <div className="stat-card"><div className="label">Pending Months</div><div className="value danger">{pending}</div><div className="sub">Please pay immediately</div></div>
      </div>

      <div className="section-card">
        <div className="section-header">
          <span className="section-title">Monthly Fee Details</span>
          <span className="section-badge">{paid}/{fees.length} Paid</span>
        </div>
        <table>
          <thead><tr>
            <th>Month</th><th>Amount</th><th>Due Date</th><th>Paid On</th><th>Status</th>
          </tr></thead>
          <tbody>
            {fees.map((f, i) => (
              <tr key={i}>
                <td style={{fontWeight:500,color:"#fff"}}>{f.month}</td>
                <td>{f.amount}</td>
                <td>{f.due}</td>
                <td>{f.paid}</td>
                <td><span className={`status-badge ${f.status==="Paid" ? "badge-paid" : "badge-pending"}`}>{f.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <div>
      <div className="topbar">
        <div>
          <div className="page-title">My Profile</div>
          <div className="page-sub">Personal & Academic Information</div>
        </div>
      </div>

      <div className="profile-hero">
        <div className="profile-avatar">{student.initials}</div>
        <div>
          <div className="profile-name">{student.name}</div>
          <div className="profile-meta">{student.course} &nbsp;|&nbsp; {student.batch}</div>
          <div className="profile-cnic">CNIC: {student.cnic}</div>
          <div style={{marginTop:"10px"}}>
            <span className="status-badge badge-present">Active Student</span>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"20px"}}>
        <div className="section-card">
          <div className="section-header"><span className="section-title">Personal Information</span></div>
          <div className="info-grid">
            {[
              ["Full Name", student.name],
              ["CNIC Number", student.cnic],
              ["Date of Birth", student.dob],
              ["Phone", student.phone],
              ["Email", student.email],
              ["Address", student.address],
            ].map(([label, value], i) => (
              <div className="info-item" key={i}>
                <label>{label}</label>
                <p>{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="section-header"><span className="section-title">Academic Information</span></div>
          <div className="info-grid">
            {[
              ["Roll Number", student.rollNo],
              ["Course", student.course],
              ["Batch", student.batch],
              ["Admission Date", student.admissionDate],
              ["Status", student.status],
              ["Center", "Main Computer Center"],
            ].map(([label, value], i) => (
              <div className="info-item" key={i}>
                <label>{label}</label>
                <p>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LOGIN
// ============================================================
function Login({ onLogin }) {
  const [cnic, setCnic] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const formatCnic = (v) => {
    const d = v.replace(/\D/g, "").slice(0, 13);
    if (d.length <= 5) return d;
    if (d.length <= 12) return `${d.slice(0,5)}-${d.slice(5)}`;
    return `${d.slice(0,5)}-${d.slice(5,12)}-${d.slice(12)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!cnic || cnic.replace(/\D/g,"").length !== 13) errs.cnic = "Please enter a valid 13-digit CNIC.";
    if (!password || password.length < 6) errs.password = "Password must be at least 6 characters.";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    onLogin();
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <span className="portal-label">Computer Center</span>
        <div className="form-card">
          <h1 className="card-title">Student Portal</h1>
          <p className="card-subtitle">Enter your CNIC and password to access your portal.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label>CNIC Number <span className="required">*</span></label>
              <input type="text" placeholder="00000-0000000-0"
                value={cnic} maxLength={15}
                onChange={e => { setCnic(formatCnic(e.target.value)); setErrors(p=>({...p,cnic:""})); }}
                className={errors.cnic ? "input-error" : ""} />
              {errors.cnic && <p className="err-msg">{errors.cnic}</p>}
            </div>

            <div className="field">
              <label>
                Password <span className="required">*</span>
                <a href="#" className="forgot-link">Forgot password?</a>
              </label>
              <div className="pw-wrap">
                <input type={showPw ? "text" : "password"} placeholder="••••••••"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors(p=>({...p,password:""})); }}
                  className={errors.password ? "input-error" : ""} />
                <button type="button" className="eye-btn" onClick={() => setShowPw(!showPw)}>
                  <Icon name={showPw ? "eyeoff" : "eye"} />
                </button>
              </div>
              {errors.password && <p className="err-msg">{errors.password}</p>}
            </div>

            <div className="divider" />
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In →"}
            </button>
          </form>
        </div>
        <p className="footer-text">© 2025 Computer Center. All rights reserved.</p>
      </div>
    </div>
  );
}

// ============================================================
// SIDEBAR NAV
// ============================================================
const navItems = [
  { id: "dashboard",  label: "Dashboard",  icon: "dashboard"  },
  { id: "attendance", label: "Attendance", icon: "attendance" },
  { id: "results",    label: "Results",    icon: "results"    },
  { id: "fee",        label: "Fee Status", icon: "fee"        },
  { id: "profile",    label: "My Profile", icon: "profile"    },
];

// ============================================================
// APP
// ============================================================
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!loggedIn) return (
    <>
      <style>{css}</style>
      <Login onLogin={() => setLoggedIn(true)} />
    </>
  );

  const renderPage = () => {
    if (page === "dashboard")  return <Dashboard setPage={setPage} />;
    if (page === "attendance") return <Attendance />;
    if (page === "results")    return <Results />;
    if (page === "fee")        return <FeeStatus />;
    if (page === "profile")    return <Profile />;
  };

  return (
    <>
      <style>{css}</style>
      <div style={{display:"flex"}}>
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-logo">
            <div className="badge">Computer Center</div>
            <h2>Student Portal</h2>
            <p>Session 2024</p>
          </div>

          <div className="nav-section">
            <div className="nav-label">Main Menu</div>
            {navItems.map(item => (
              <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`}
                onClick={() => setPage(item.id)}>
                <Icon name={item.icon} />
                {item.label}
              </button>
            ))}
          </div>

          <div className="sidebar-footer">
            <div className="user-chip">
              <div className="avatar">{student.initials}</div>
              <div className="user-info">
                <p>{student.name}</p>
                <span>{student.rollNo}</span>
              </div>
            </div>
            <button className="logout-btn" style={{width:"100%",marginTop:"10px"}}
              onClick={() => { setLoggedIn(false); setPage("dashboard"); }}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="main">{renderPage()}</div>
      </div>
    </>
  );
}

import React, { useState } from "react";

const USERS = [
  { id: 1, username: "admin", password: "789admin", role: "admin",    name: "Admin",       flat: null    },
  { id: 2, username: "ganesh", password: "ganesh007", role: "resident", name: "Ganesh Balaji", flat: "G-18" },
  { id: 3, username: "kohli",   password: "vk18",   role: "resident", name: "Virat Kohli",  flat: "V-07" },
  { id: 4, username: "vijay",   password: "jv10",   role: "resident", name: "Joseph Vijay",  flat: "J-11" },
  { id: 5, username: "Ronaldo",   password: "cr7",   role: "resident", name: "Cristiano Ronaldo",  flat: "R-13" },
];
const STARTING_RESIDENTS = [
  { id: 2, name: "Ganesh Balaji", flat: "G-18" },
  { id: 3, name: "Virat Kohli",  flat: "V-07" },
  { id: 4, name: "Joseph vijay",  flat: "J-11" },
  { id: 5, name: "Cristiano Ronaldo",  flat: "R-13" },
];

const COMPLAINT_CATEGORIES = ["Cleaning", "Electrical", "Plumbing", "Security", "Other"];


function saveData(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value));
}

function loadData(key, fallback) {

  const saved = sessionStorage.getItem(key);
  if (saved) {
    return JSON.parse(saved);
  }
  return fallback;
}


const S = {
  
  page: {
    minHeight: "100vh",
    background: "#f0f4f8",
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    color: "#1a202c",
  },
  loginPage: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #e6e8f0 0%, #f0eef1 100%)",
  },
  loginBox: {
    background: "#2d2a2a",
    borderRadius: 16,
    padding: "40px 36px",
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  },
  loginTitle: {
    fontSize: 26,
    fontWeight: 800,
    color: "#ebecef",
    marginBottom: 4,
    textAlign: "center",
  },
  loginSub: {
    fontSize: 13,
    color: "#e8ebf1",
    marginBottom: 28,
    textAlign: "center",
  },

  topbar: {
    background: "#fff",
    borderBottom: "1px solid #e2e8f0",
    padding: "0 24px",
    height: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
  },
  topbarBrand: {
    fontSize: 20,
    fontWeight: 800,
    color: "#4c51bf",
  },
  topbarRight: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },

  main: {
    maxWidth: 860,
    margin: "0 auto",
    padding: "28px 20px",
  },

  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid #e2e8f0",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 700,
    marginBottom: 16,
    color: "#2d3748",
  },

  tabs: {
    display: "flex",
    gap: 4,
    background: "#edf2f7",
    borderRadius: 10,
    padding: 4,
    marginBottom: 24,
  },
  tab: (active) => ({
    flex: 1,
    padding: "9px 16px",
    borderRadius: 7,
    border: "none",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    background: active ? "#fff" : "transparent",
    color: active ? "#f6f6f9" : "#718096",
    boxShadow: active ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
    transition: "all 0.15s",
  }),

  fieldGroup: { marginBottom: 16 },
  fieldLabel: {
    display: "block",
    fontSize: 12,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "#718096",
    marginBottom: 6,
  },
  input: {
  width: "100%",
  padding: "10px 14px",
  border: "1.5px solid #e2e8f0",
  borderRadius: 8,
  fontSize: 14,
  color: "#ffffff",          
  background: "#1a202c",     
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
},
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
    marginBottom: 4,
  },

  btnPrimary: {
    background: "#4c51bf",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 22px",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  btnRed: {
    background: "#fff5f5",
    color: "#e53e3e",
    border: "1.5px solid #fed7d7",
    borderRadius: 8,
    padding: "6px 14px",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  btnGhost: {
    background: "transparent",
    color: "#718096",
    border: "1.5px solid #e2e8f0",
    borderRadius: 8,
    padding: "7px 16px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  btnFull: { width: "100%" },

  errorMsg: {
    background: "#fff5f5",
    border: "1px solid #fed7d7",
    color: "#c53030",
    padding: "10px 14px",
    borderRadius: 8,
    fontSize: 13,
    marginBottom: 14,
  },
  successMsg: {
    background: "#f0fff4",
    border: "1px solid #9ae6b4",
    color: "#276749",
    padding: "10px 14px",
    borderRadius: 8,
    fontSize: 13,
    marginBottom: 14,
  },

  residentRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
    background: "#f7fafc",
    borderRadius: 9,
    border: "1px solid #e2e8f0",
    marginBottom: 10,
  },
  residentInfo: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #e8eaf3, #a396b0)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: 16,
    flexShrink: 0,
  },
  residentName: {
    fontWeight: 600,
    fontSize: 14,
    color: "#f1f3f7",
  },
  flatChip: {
    display: "inline-block",
    background: "#ebf4ff",
    color: "#cdd1d6",
    border: "1px solid #bee3f8",
    padding: "2px 10px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 600,
    marginLeft: 8,
  },

  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
    marginBottom: 20,
  },
  statBox: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: "16px 20px",
    textAlign: "center",
    boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
  },
  statNum: (color) => ({
    fontSize: 36,
    fontWeight: 800,
    color: color,
    lineHeight: 1,
  }),
  statLabel: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "#a0aec0",
    marginTop: 4,
  },

  complaintCard: {
    padding: "14px 16px",
    background: "#f7fafc",
    borderRadius: 9,
    border: "1px solid #e2e8f0",
    marginBottom: 12,
  },
  complaintMeta: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  complaintDesc: {
    fontSize: 13,
    color: "#718096",
    lineHeight: 1.5,
  },
  catChip: {
    background: "#e9d8fd",
    color: "#d9d7e0",
    border: "1px solid #d6bcfa",
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
  },
  dateText: {
    fontSize: 11,
    color: "#a0aec0",
    marginLeft: "auto",
  },

  badge: (status) => {
    const colors = {
      "Open":        { bg: "#fff5f5", color: "#c53030", border: "#fed7d7" },
      "In Progress": { bg: "#fffbeb", color: "#b7791f", border: "#fef3c7" },
      "Resolved":    { bg: "#f0fff4", color: "#276749", border: "#9ae6b4" },
    };
    const c = colors[status] || colors["Open"];
    return {
      background: c.bg,
      color: c.color,
      border: `1px solid ${c.border}`,
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.04em",
    };
  },

  roleTag: (role) => ({
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    background: role === "admin" ? "#faf5ff" : "#f0fff4",
    color: role === "admin" ? "#553c9a" : "#276749",
    border: role === "admin" ? "1px solid #d6bcfa" : "1px solid #9ae6b4",
  }),

  flatBanner: {
    background: "linear-gradient(135deg, #dddfe7, #764ba2)",
    borderRadius: 12,
    padding: "20px 24px",
    marginBottom: 20,
    color: "#fff",
  },
  flatBannerTitle: {
    fontSize: 24,
    fontWeight: 800,
    marginBottom: 4,
  },
  flatBannerSub: {
    fontSize: 13,
    opacity: 0.85,
  },

  statusChange: {
    marginTop: 10,
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 12,
    color: "#718096",
  },
  select: {
    padding: "4px 10px",
    borderRadius: 6,
    border: "1px solid #e2e8f0",
    fontSize: 12,
    fontFamily: "inherit",
    cursor: "pointer",
  },

  emptyState: {
    textAlign: "center",
    padding: "24px",
    color: "#a0aec0",
    fontSize: 13,
  },
  userChip: {
    background: "#edf2f7",
    border: "1px solid #e2e8f0",
    padding: "4px 12px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 600,
    color: "#718096",
  },
  divider: {
    height: 1,
    background: "#e2e8f0",
    margin: "16px 0",
  },
  
  demoCreds: {
    marginTop: 20,
    padding: "12px 14px",
    background: "#f7fafc",
    borderRadius: 8,
    border: "1px solid #e2e8f0",
  },
  demoTitle: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    color: "#a0aec0",
    marginBottom: 8,
  },
  demoRow: {
    fontSize: 12,
    color: "#718096",
    marginBottom: 4,
  },
};


function Login({ onLogin }) {
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");

  function handleLogin() {
    
    const matchedUser = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (!matchedUser) {
      
      setError("Wrong username or password try again");
      return;
    }

    setError("");
    onLogin(matchedUser);
  }

  return (
    <div style={S.loginPage}>
      <div style={S.loginBox}>
        <div style={S.loginTitle}> Residence management login and maintenance complaint system</div>
        <div style={S.loginSub}>Resident Management System</div>

        {/* Show error message if login fails */}
        {error && <div style={S.errorMsg}>⚠️ {error}</div>}

        {/* Username input */}
        <div style={S.fieldGroup}>
          <label style={S.fieldLabel}>Username</label>
          <input
            style={S.input}
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter the username"
          />
        </div>

        {/* Password input */}
        <div style={S.fieldGroup}>
          <label style={S.fieldLabel}>Password</label>
          <input
            style={S.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter the password"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
        </div>

        {/* Login button */}
        <button
          style={{ ...S.btnPrimary, ...S.btnFull }}
          onClick={handleLogin}
        >
          Sign In →
        </button>

        {/* Demo */}
        <div style={S.demoCreds}>
          <div style={S.demoTitle}>Demo</div>
          {USERS.map((u) => (
            <div key={u.id} style={S.demoRow}>
              <strong style={{ color: "#4a5568" }}>{u.username}</strong>{" "}
              / {u.password} —{" "}
              <span style={S.roleTag(u.role)}>{u.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function AdminDashboard({ residents, setResidents, complaints, setComplaints }) {

  const [activeTab, setActiveTab] = useState("residents");

  const [newName, setNewName]       = useState("");
  const [newFlat, setNewFlat]       = useState("");
  const [formError, setFormError]   = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const openCount       = complaints.filter((c) => c.status === "Open").length;
  const inProgressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount   = complaints.filter((c) => c.status === "Resolved").length;

  function handleAddResident() {
    setFormError("");
    setFormSuccess("");

    if (!newName.trim() || !newFlat.trim()) {
      setFormError("Please fill  both Name and Flat Number.");
      return;
    }

    const isDuplicate = residents.find(
      (r) => r.flat.toLowerCase() === newFlat.trim().toLowerCase()
    );
    if (isDuplicate) {
      setFormError(
        `Flat "${newFlat.trim()}" already exists. Each flat must be unique.`
      );
      return;
    }

    const newResident = {
      id:   Date.now(),        
      name: newName.trim(),
      flat: newFlat.trim(),
    };

  
    setResidents([...residents, newResident]);
    setNewName("");
    setNewFlat("");
    setFormSuccess("Resident added successfully!");
    setTimeout(() => setFormSuccess(""), 3000); 
  }

  function handleDeleteResident(id) {
    
    setResidents(residents.filter((r) => r.id !== id));
  
    setComplaints(complaints.filter((c) => c.residentId !== id));
  }

  function handleStatusChange(complaintId, newStatus) {
    const updated = complaints.map((c) =>
      c.id === complaintId ? { ...c, status: newStatus } : c
    );
    setComplaints(updated);
  }

  return (
    <div>
      {/* Tab switcher */}
      <div style={S.tabs}>
        <button
          style={S.tab(activeTab === "residents")}
          onClick={() => setActiveTab("residents")}
        >
           Residents
        </button>
        <button
          style={S.tab(activeTab === "complaints")}
          onClick={() => setActiveTab("complaints")}
        >
           Complaints
        </button>
      </div>

      {/* ══ RESIDENTS TAB ══════════════════════════════════ */}
      {activeTab === "residents" && (
        <>
          {/* Add Resident Form */}
          <div style={S.card}>
            <div style={S.cardTitle}> Add New Resident</div>

            {formError   && <div style={S.errorMsg}>⚠️ {formError}</div>}
            {formSuccess && <div style={S.successMsg}>✅ {formSuccess}</div>}

            {/* Two-column layout for inputs */}
            <div style={S.twoCol}>
              <div style={S.fieldGroup}>
                <label style={S.fieldLabel}>Full Name</label>
                <input
                  style={S.input}
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g messi"
                />
              </div>
              <div style={S.fieldGroup}>
                <label style={S.fieldLabel}>Flat Number</label>
                <input
                  style={S.input}
                  type="text"
                  value={newFlat}
                  onChange={(e) => setNewFlat(e.target.value)}
                  placeholder="e.g. j-007"
                />
              </div>
            </div>

            <button style={S.btnPrimary} onClick={handleAddResident}>
              Add Resident
            </button>
          </div>

          {/* Resident List */}
          <div style={S.card}>
            <div style={S.cardTitle}> All Residents ({residents.length})</div>

            {residents.length === 0 ? (
              <div style={S.emptyState}>No residents added yet.</div>
            ) : (
              residents.map((r) => (
                <div key={r.id} style={S.residentRow}>
                  {/* Left: avatar + name + flat */}
                  <div style={S.residentInfo}>
                    <div style={S.avatar}>{r.name[0]}</div>
                    <div>
                      <span style={S.residentName}>{r.name}</span>
                      <span style={S.flatChip}>Flat {r.flat}</span>
                    </div>
                  </div>
                  {/* Right: delete button */}
                  <button
                    style={S.btnRed}
                    onClick={() => handleDeleteResident(r.id)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {/* ══ COMPLAINTS TAB ═════════════════════════════════ */}
      {activeTab === "complaints" && (
        <>
          {/* Stats: Open / In Progress / Resolved counts */}
          <div style={S.statsRow}>
            <div style={S.statBox}>
              <div style={S.statNum("#e53e3e")}>{openCount}</div>
              <div style={S.statLabel}>Open</div>
            </div>
            <div style={S.statBox}>
              <div style={S.statNum("#d69e2e")}>{inProgressCount}</div>
              <div style={S.statLabel}>In Progress</div>
            </div>
            <div style={S.statBox}>
              <div style={S.statNum("#38a169")}>{resolvedCount}</div>
              <div style={S.statLabel}>Resolved</div>
            </div>
          </div>

          {/* All complaints from all residents */}
          <div style={S.card}>
            <div style={S.cardTitle}>
              📋 All Complaints ({complaints.length})
            </div>

            {complaints.length === 0 ? (
              <div style={S.emptyState}>No complaints raised yet.</div>
            ) : (
              complaints.map((c) => (
                <div key={c.id} style={S.complaintCard}>
                  {/* Top row: resident name, flat, category, status, date */}
                  <div style={S.complaintMeta}>
                    <strong style={{ fontSize: 13 }}>{c.residentName}</strong>
                    <span style={S.flatChip}>Flat {c.flat}</span>
                    <span style={S.catChip}>{c.category}</span>
                    <span style={S.badge(c.status)}>{c.status}</span>
                    <span style={S.dateText}>{c.date}</span>
                  </div>

                  {/* Complaint description */}
                  <div style={S.complaintDesc}>{c.description}</div>

                  {/* Admin: dropdown to change status */}
                  <div style={S.statusChange}>
                    <span>Change status:</span>
                    <select
                      style={S.select}
                      value={c.status}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    >
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}


function ResidentDashboard({ user, complaints, setComplaints }) {

  const [category,    setCategory]    = useState("Plumbing");
  const [description, setDescription] = useState("");
  const [formError,   setFormError]   = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  
  const myComplaints = complaints.filter((c) => c.residentId === user.id);

  function handleRaiseComplaint() {
    setFormError("");
    setFormSuccess("");

    if (!description.trim()) {
      setFormError("Please describe the issue before submitting.");
      return;
    }

    const newComplaint = {
      id:           Date.now(),     
      residentId:   user.id,         
      residentName: user.name,       
      flat:         user.flat,     
      category:     category,        
      description:  description.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
      }),
      status: "Open",                
    };

    setComplaints([...complaints, newComplaint]);
    setDescription("");
    setFormSuccess("Your complaint has been submitted!");
    setTimeout(() => setFormSuccess(""), 3000);
  }

  return (
    <div>
      {/* Flat info banner */}
      <div style={S.flatBanner}>
        <div style={S.flatBannerTitle}>Flat {user.flat}</div>
        <div style={S.flatBannerSub}>
          Welcome, {user.name}. Raise and track your maintenance requests below.
        </div>
      </div>

      {/* Raise Complaint Form */}
      <div style={S.card}>
        <div style={S.cardTitle}>🔧 Raise a Complaint</div>

        {formError   && <div style={S.errorMsg}>⚠️ {formError}</div>}
        {formSuccess && <div style={S.successMsg}>✅ {formSuccess}</div>}

        {/* Category dropdown */}
        <div style={S.fieldGroup}>
          <label style={S.fieldLabel}>Category</label>
          <select
            style={S.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Description textarea */}
        <div style={S.fieldGroup}>
          <label style={S.fieldLabel}>Description</label>
          <textarea
            style={{ ...S.input, minHeight: 90, resize: "vertical" }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the problem "
          />
        </div>

        <button style={S.btnPrimary} onClick={handleRaiseComplaint}>
          Submit Complaint
        </button>
      </div>

      {/* This resident's own complaints only */}
      <div style={S.card}>
        <div style={S.cardTitle}>
          📋 My Complaints ({myComplaints.length})
        </div>

        {myComplaints.length === 0 ? (
          <div style={S.emptyState}>
            You have not raised any complaints yet.
          </div>
        ) : (
          myComplaints.map((c) => (
            <div key={c.id} style={S.complaintCard}>
              <div style={S.complaintMeta}>
                <span style={S.catChip}>{c.category}</span>
                <span style={S.badge(c.status)}>{c.status}</span>
                <span style={S.dateText}>{c.date}</span>
              </div>
              <div style={S.complaintDesc}>{c.description}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


function App() {
  
  const [currentUser, setCurrentUser] = useState(null);

  const [residents, setResidentsRaw] = useState(() =>
    loadData("aos_residents", STARTING_RESIDENTS)
  );

  const [complaints, setComplaintsRaw] = useState(() =>
    loadData("aos_complaints", [])
  );

  function setResidents(newList) {
    setResidentsRaw(newList);
    saveData("aos_residents", newList);
  }

  function setComplaints(newList) {
    setComplaintsRaw(newList);
    saveData("aos_complaints", newList);
  }

  function handleLogin(user) {
    setCurrentUser(user);
  }

  function handleLogout() {
    setCurrentUser(null);
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={S.page}>

      {/* ── Top navigation bar ── */}
      <div style={S.topbar}>
        <div style={S.topbarBrand}>🏢 ApartmentOS</div>
        <div style={S.topbarRight}>
          <span style={S.userChip}>{currentUser.name}</span>
          <span style={S.roleTag(currentUser.role)}>{currentUser.role}</span>
          <button style={S.btnGhost} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* ── Page content ── */}
      <div style={S.main}>

        {/* Show Admin dashboard if role is "admin" */}
        {currentUser.role === "admin" && (
          <AdminDashboard
            residents={residents}
            setResidents={setResidents}
            complaints={complaints}
            setComplaints={setComplaints}
          />
        )}

        {/* Show Resident dashboard if role is "resident" */}
        {currentUser.role === "resident" && (
          <ResidentDashboard
            user={currentUser}
            complaints={complaints}
            setComplaints={setComplaints}
          />
        )}

      </div>
    </div>
  );
}

export default App;
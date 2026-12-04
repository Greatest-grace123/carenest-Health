
import { useState, useEffect } from "react";
import { getPatients, createPatient } from "./api";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
 const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    address: "",
    lmp: "",
  });
  useEffect(() => {
  async function loadPatients() {
    try {
      const data = await getPatients();
      setPatients(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  loadPatients();
}, []);

  const menuItems = [
    "Dashboard",
    "Patients",
    "Antenatal Visits",
    "Investigations",
    "Appointments",
    "Follow-ups",
    "Health Education",
  ];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

 
async function handleSubmit(event) {
  event.preventDefault();
  setError("");

  try {
    const newPatient = await createPatient({
      ...formData,
      age: Number(formData.age),
      lmp: formData.lmp || null,
    });

    setPatients((previousPatients) => [
      ...previousPatients,
      newPatient,
    ]);

    setFormData({
      name: "",
      phone: "",
      age: "",
      address: "",
      lmp: "",
    });

    setShowForm(false);
    setActivePage("Patients");
  } catch (err) {
    setError(err.message);
  }
}


  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <h2>CareNest</h2>
          <span>HEALTH</span>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activePage === item ? "menu-item active" : "menu-item"
              }
              onClick={() => {
                setActivePage(item);
                setShowForm(false);
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>CareNest Health</p>
          <small>Maternal care management</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome">Healthcare Management</p>
            <h3>{showForm ? "Register Patient" : activePage}</h3>
          </div>

          <div className="profile">
            <div className="avatar">H</div>
            <div>
              <strong>Healthcare Worker</strong>
              <small>Facility Staff</small>
            </div>
          </div>
        </header>

        <section className="page-content">
          {activePage === "Dashboard" && !showForm && (
            <>
              <div className="page-heading">
                <div>
                  <h1>Good day!</h1>
                  <p>
                    Here is an overview of your maternal care activities.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => {
                    setActivePage("Patients");
                    setShowForm(true);
                  }}
                >
                  + Register Patient
                </button>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <p>Total Patients</p>
                  <h2>{patients.length}</h2>
                  <span>Patients registered in this session</span>
                </div>

                <div className="stat-card">
                  <p>Appointments Today</p>
                  <h2>0</h2>
                  <span>Scheduled visits</span>
                </div>

                <div className="stat-card">
                  <p>Pending Follow-ups</p>
                  <h2>0</h2>
                  <span>Require attention</span>
                </div>

                <div className="stat-card">
                  <p>Results to Review</p>
                  <h2>0</h2>
                  <span>Awaiting review</span>
                </div>
              </div>

              <div className="content-grid">
                <section className="panel">
                  <h3>Today's Appointments</h3>
                  <p className="panel-description">
                    Keep track of upcoming antenatal visits.
                  </p>
                  <div className="empty-state">
                    <p>No appointments added yet.</p>
                  </div>
                </section>

                <section className="panel">
                  <h3>Follow-up Activities</h3>
                  <p className="panel-description">
                    Monitor patients who need further contact.
                  </p>
                  <div className="empty-state">
                    <p>No follow-up records added yet.</p>
                  </div>
                </section>
              </div>
            </>
          )}

          {activePage === "Patients" && (
            <section className="panel patient-panel">
              <div className="section-heading">
                <div>
                  <h2>Patient Records</h2>
                  <p className="panel-description">
                    Register and manage pregnant women's records.
                  </p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setShowForm(!showForm)}
                >
                  {showForm ? "Cancel" : "+ Register Patient"}
                </button>
              </div>

              {showForm && (
                <form className="patient-form" onSubmit={handleSubmit}>
                  <h3>New Patient Registration</h3>

                  <label>Patient's Full Name *</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />

                  <label>Phone Number *</label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                  />

                  <label>Age *</label>
                  <input
                    name="age"
                    type="number"
                    min="10"
                    max="100"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Enter age"
                    required
                  />

                  <label>Address</label>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter residential address"
                  />

                  <label>Last Menstrual Period (LMP)</label>
                  <input
                    name="lmp"
                    type="date"
                    value={formData.lmp}
                    onChange={handleChange}
                  />

                  <p className="form-note">
                    Leave LMP blank if the date is unknown. It must not be
                    guessed.
                  </p>

                  <button className="primary-button" type="submit">
                    Save Patient
                  </button>
                </form>
              )}
              {error && <p className="form-note">{error}</p>}

             {!showForm && loading && <p>Loading patient records...</p>}

{!showForm && !loading && !error && (
  patients.length === 0 ? (
                  <div className="empty-state">
                    <h3>No patients registered yet</h3>
                    <p>Click Register Patient to add the first record.</p>
                  </div>
                ) : (
                  <div className="patient-list">
                    {patients.map((patient) => (
                      <div className="patient-row" key={patient.id}>
                        <div>
                          <strong>{patient.name}</strong>
                          <p>{patient.phone}</p>
                        </div>
                        <span>{patient.age} years</span>
                      </div>
                    ))}
                  </div>
                )
              )}
            </section>
          )}

          {!["Dashboard", "Patients"].includes(activePage) && (
            <section className="panel">
              <h2>{activePage}</h2>
              <p className="panel-description">
                This section is under development. We will build this feature
                next.
              </p>
            </section>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

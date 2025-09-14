import React, { useState, useEffect } from "react";
import Header from "../Header/index";
import PatientList from "../../PatientList/index";
import Dashboard from "../../Dashboard";
import PatientProfile from "../../PatientProfile/index";
import {
  fetchPatientsData,
  transformPatientData,
  findPatientByName,
} from "../../../services/patientAPI";

const MainLayout = () => {
  const [patientsData, setPatientsData] = useState([]);
  const [patientsList, setPatientsList] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPatientsData = async () => {
      try {
        setLoading(true);
        const apiData = await fetchPatientsData();
        const transformedData = transformPatientData(apiData);

        setPatientsData(apiData);
        setPatientsList(transformedData.patientsList);
        setSelectedPatient(transformedData.selectedPatient);

        const jessicaId = transformedData.patientsList.find(
          (p) => p.name === "Jessica Taylor"
        )?.id;
        setSelectedPatientId(jessicaId || 1);

        setError(null);
      } catch (err) {
        console.error("Failed to load patients data:", err);
        setError("Failed to load patient data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadPatientsData();
  }, []);

  const handlePatientSelect = (patient) => {
    setSelectedPatientId(patient.id);
    const fullPatientData = findPatientByName(patientsData, patient.name);
    setSelectedPatient(fullPatientData);
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--unnamed-color-f6f6f6)" }}
      >
        <div className="text-center">
          <div
            className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
            style={{
              borderColor: "var(--activestate_bg_1)",
              borderTopColor: "transparent",
            }}
          ></div>
          <p className="body-secondary-info-14pt">Loading patient data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--unnamed-color-f6f6f6)" }}
      >
        <div className="text-center max-w-lg">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "var(--unnamed-color-ff6200)" }}
          >
            <span
              style={{
                color: "var(--unnamed-color-ffffff)",
                fontSize: "1.5rem",
              }}
            >
              ⚠
            </span>
          </div>
          <h2 className="inner-card-title-18pt mb-2">API Connection Failed</h2>
          <p
            className="body-secondary-info-14pt mb-4"
            style={{ color: "var(--unnamed-color-ff6200)" }}
          >
            {error}
          </p>

          <div
            className="rounded-lg p-4 mb-4 text-left"
            style={{
              backgroundColor: "var(--activestate_bg_2)",
              border: "1px solid var(--activestate_bg_1)",
            }}
          >
            <h3 className="body-emphasized-14pt mb-2">Status:</h3>
            <p className="body-regular-14">
              • Proxy setup: {window.location.origin}/api
              <br />
              • Check Network tab for request details
              <br />• Open Console (F12) for detailed error logs
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 rounded-lg transition-colors body-emphasized-14pt"
            style={{
              backgroundColor: "var(--activestate_bg_1)",
              color: "var(--unnamed-color-ffffff)",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "var(--unnamed-color-007bc7)")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "var(--activestate_bg_1)")
            }
          >
            Retry API Call
          </button>
        </div>
      </div>
    );
  }

  if (!selectedPatient) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--unnamed-color-f6f6f6)" }}
      >
        <p className="body-secondary-info-14pt">No patient data available.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--unnamed-color-f6f6f6)",
      }}
    >
      <Header />

      <div
        style={{
          display: "flex",
          height: "calc(100vh - 90px)",
          margin: "10px 15px 15px 15px",
        }}
      >
        {/* Left Sidebar - Patient List */}
        <div
          style={{
            width: "370px",
            backgroundColor: "var(--unnamed-color-f6f6f6)",
            flexShrink: 0,
            borderRadius: "15px 0 0 15px",
            overflow: "hidden",
          }}
        >
          <PatientList
            patients={patientsList}
            selectedPatientId={selectedPatientId}
            onPatientSelect={handlePatientSelect}
            loading={loading}
          />
        </div>

        {/* Main Content Area */}
        <div
          style={{
            flex: 1,
            backgroundColor: "var(--unnamed-color-f6f6f6)",
            overflow: "hidden",
          }}
        >
          <Dashboard patientData={selectedPatient} />
        </div>

        {/* Right Sidebar - Patient Profile */}
        <div
          style={{
            width: "370px",
            backgroundColor: "var(--unnamed-color-f6f6f6)",
            flexShrink: 0,
            borderRadius: "0 15px 15px 0",
            overflow: "hidden",
          }}
        >
          <PatientProfile patientData={selectedPatient} />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;

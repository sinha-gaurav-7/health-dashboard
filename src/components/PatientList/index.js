import React from "react";
import { Search } from "lucide-react";

const PatientList = ({
  patients,
  selectedPatientId,
  onPatientSelect,
  loading,
}) => {
  if (loading) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "20px",
        }}
      >
        <div
          style={{
            backgroundColor: "var(--unnamed-color-ffffff)",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="text-center">
            <div
              className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-2"
              style={{ borderColor: "var(--activestate_bg_1)" }}
            ></div>
            <p className="body-secondary-info-14pt">Loading patients...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      {/* Patients Container - Single White Box */}
      <div
        style={{
          backgroundColor: "var(--unnamed-color-ffffff)",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
        }}
      >
        {/* Header - Fixed */}
        <div style={{ flexShrink: 0, marginBottom: "20px" }}>
          <div className="flex items-center justify-between">
            <h2
              className="inner-card-title-18pt"
              style={{ color: "var(--unnamed-color-072635)" }}
            >
              Patients
            </h2>
            <Search
              size={20}
              style={{ color: "var(--unnamed-color-878787)" }}
            />
          </div>
        </div>

        <div
          style={{
            flex: 1,
            overflow: "auto",
            minHeight: 0,
          }}
        >
          {patients.length === 0 ? (
            <div className="p-4 text-center">
              <p className="body-secondary-info-14pt">No patients available.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  onClick={() => onPatientSelect(patient)}
                  className="flex items-center p-3 rounded-lg cursor-pointer transition-colors"
                  style={{
                    backgroundColor:
                      patient.id === selectedPatientId
                        ? "var(--activestate_bg_2)"
                        : "transparent",
                    border:
                      patient.id === selectedPatientId
                        ? "2px solid var(--activestate_bg_1)"
                        : "2px solid transparent",
                  }}
                  onMouseOver={(e) => {
                    if (patient.id !== selectedPatientId) {
                      e.target.style.backgroundColor =
                        "var(--unnamed-color-f6f6f6)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (patient.id !== selectedPatientId) {
                      e.target.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  <img
                    src={patient.avatar}
                    alt={patient.name}
                    className="w-12 h-12 rounded-full object-cover mr-3"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        patient.name
                      )}&background=01F0D0&color=072635`;
                    }}
                  />
                  <div className="flex-1">
                    <h3
                      className="body-emphasized-14pt"
                      style={{ color: "var(--unnamed-color-072635)" }}
                    >
                      {patient.name}
                    </h3>
                    <p className="body-secondary-info-14pt">
                      {patient.gender}, {patient.age}
                    </p>
                  </div>
                  <img src="more_horiz_FILL0_wght300_GRAD0_opsz24.svg" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientList;

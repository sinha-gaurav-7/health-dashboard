import React from "react";
import BloodPressureChart from "../BloodPressureChart";

const Dashboard = ({ patientData }) => {
  // Get current vital signs from latest diagnosis
  const currentVitals = patientData?.diagnosis_history?.[0] || {};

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
          marginBottom: "20px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          flexShrink: 0,
        }}
      >
        <div className="mb-4">
          <h1
            className="card-title-24pt"
            style={{ color: "var(--unnamed-color-072635)", fontWeight: "bold" }}
          >
            Diagnosis History
          </h1>
        </div>

        {/* Blood Pressure Chart */}
        <div style={{ marginBottom: "20px" }}>
          <BloodPressureChart patientData={patientData} />
        </div>

        {/* Vital Signs Cards */}
        <div className="grid grid-cols-3 gap-4">
          {/* Respiratory Rate */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: "#E0F3FF", // Light blue background
              border: "1px solid #B3E0FF",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <img
                  src="respiratory.svg"
                  alt="Respiratory"
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div>
              <h3
                className="body-emphasized-14pt mb-1 mt-4"
                style={{
                  color: "var(--unnamed-color-000000)",
                }}
              >
                Respiratory Rate
              </h3>
              <div className="flex items-baseline space-x-1 mb-1">
                <span
                  className="card-title-24pt"
                  style={{
                    color: "var(--unnamed-color-000000)",
                    fontSize: "2rem",
                  }}
                >
                  {currentVitals.respiratory_rate?.value || 20}
                </span>
                <span
                  className="body-secondary-info-14pt"
                  style={{ color: "var(--unnamed-color-000000)" }}
                >
                  bpm
                </span>
              </div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-000000)" }}
              >
                {currentVitals.respiratory_rate?.levels || "Normal"}
              </p>
            </div>
          </div>

          {/* Temperature */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: "#FFE6E6",
              border: "1px solid #FFB3B3",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <img
                  src="temperature.svg"
                  alt="Respiratory"
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div>
              <h3
                className="body-emphasized-14pt mb-1 mt-4"
                style={{ color: "var(--unnamed-color-000000)" }}
              >
                Temperature
              </h3>
              <div className="flex items-baseline space-x-1 mb-1">
                <span
                  className="card-title-24pt"
                  style={{
                    color: "var(--unnamed-color-000000)",
                    fontSize: "2rem",
                  }}
                >
                  {currentVitals.temperature?.value || 98.6}
                </span>
                <span
                  className="body-secondary-info-14pt"
                  style={{ color: "var(--unnamed-color-000000)" }}
                >
                  °F
                </span>
              </div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-000000)" }}
              >
                {currentVitals.temperature?.levels || "Normal"}
              </p>
            </div>
          </div>

          {/* Heart Rate */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: "#FFE6F0",
              border: "1px solid #FFB3D1",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#C1558B" }}
              >
                <img
                  src="HeartBPM.svg"
                  alt="Respiratory"
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
            <div>
              <h3
                className="body-emphasized-14pt mb-1 mt-4"
                style={{ color: "var(--unnamed-color-000000)" }}
              >
                Heart Rate
              </h3>
              <div className="flex items-baseline space-x-1 mb-1">
                <span
                  className="card-title-24pt"
                  style={{
                    color: "var(--unnamed-color-000000)",
                    fontSize: "2rem",
                  }}
                >
                  {currentVitals.heart_rate?.value || 78}
                </span>
                <span
                  className="body-secondary-info-14pt"
                  style={{ color: "var(--unnamed-color-000000)" }}
                >
                  bpm
                </span>
              </div>
              <p
                className="body-secondary-info-14pt flex items-center"
                style={{ color: "var(--unnamed-color-000000)" }}
              >
                <div className="mr-2">
                  <img
                    src="ArrowDown.svg"
                    style={{ height: "10px", width: "10px" }}
                  />
                </div>
                {currentVitals.heart_rate?.levels || "Lower than Average"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic List Section */}
      {/* Diagnostic List Section - Fixed Header with Scrollable Content */}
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
        {/* Fixed Header - Does not scroll */}
        <div style={{ flexShrink: 0, marginBottom: "20px" }}>
          <h2 className="mb-4" style={{ color: "var(--unnamed-color-072635)" }}>
            Diagnostic List
          </h2>

          {/* Table Header - Fixed */}
          <div
            className="grid grid-cols-3 gap-4 p-3"
            style={{
              backgroundColor: "var(--unnamed-color-f6f6f6)",
              borderRadius: "2rem",
            }}
          >
            <div
              className="body-emphasized-14pt"
              style={{ color: "var(--unnamed-color-000000)" }}
            >
              Problem/Diagnosis
            </div>
            <div
              className="body-emphasized-14pt"
              style={{ color: "var(--unnamed-color-000000)" }}
            >
              Description
            </div>
            <div
              className="body-emphasized-14pt"
              style={{ color: "var(--unnamed-color-000000)" }}
            >
              Status
            </div>
          </div>
        </div>

        {/* Scrollable Table Content */}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            minHeight: 0,
          }}
        >
          <div className="space-y-3">
            {patientData?.diagnostic_list?.map((diagnosis, index) => (
              <div
                key={index}
                className="grid grid-cols-3 gap-4 py-3"
                style={{
                  borderBottom: "1px solid var(--unnamed-color-f6f6f6)",
                }}
              >
                <div
                  className="body-emphasized-14pt px-3"
                  style={{ color: "var(--unnamed-color-707070)" }}
                >
                  {diagnosis.name}
                </div>
                <div
                  className="body-emphasized-14pt"
                  style={{ color: "var(--unnamed-color-707070)" }}
                >
                  {diagnosis.description}
                </div>
                <div>
                  <span
                    className="inline-flex py-1 rounded-full body-emphasized-14pt"
                    style={{ color: "var(--unnamed-color-707070)" }}
                  >
                    {diagnosis.status}
                  </span>
                </div>
              </div>
            )) || (
              <div className="text-center py-6">
                <p className="body-secondary-info-14pt">
                  No diagnostic information available
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

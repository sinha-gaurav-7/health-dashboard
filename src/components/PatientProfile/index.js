import React from "react";

const PatientProfile = ({ patientData }) => {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      {/* Patient Profile Section */}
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
        {/* Patient Photo and Name */}
        <div className="text-center mb-6">
          <img
            src={patientData.profile_picture}
            alt={patientData.name}
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
          />
          <h2
            style={{ color: "var(--unnamed-color-072635)", fontWeight: "bold" }}
          >
            {patientData.name}
          </h2>
        </div>

        {/* Patient Details */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-3">
            <div>
              <img src="BirthIcon.svg" />
            </div>
            <div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-707070)" }}
              >
                Date Of Birth
              </p>
              <p
                className="body-emphasized-14pt"
                style={{ color: "var(--unnamed-color-072635)" }}
              >
                August 23, 1996
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div>
              <img src="FemaleIcon.svg" />
            </div>
            <div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-707070)" }}
              >
                Gender
              </p>
              <p
                className="body-emphasized-14pt"
                style={{ color: "var(--unnamed-color-072635)" }}
              >
                {patientData.gender}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div>
              <img src="PhoneIcon.svg" />
            </div>
            <div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-707070)" }}
              >
                Contact Info
              </p>
              <p
                className="body-emphasized-14pt"
                style={{ color: "var(--unnamed-color-072635)" }}
              >
                {patientData.phone_number}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div>
              <img src="PhoneIcon.svg" />
            </div>
            <div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-707070)" }}
              >
                Emergency Contacts
              </p>
              <p
                className="body-emphasized-14pt"
                style={{ color: "var(--unnamed-color-072635)" }}
              >
                {patientData.emergency_contact}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div>
              <img src="InsuranceIcon.svg" />
            </div>
            <div>
              <p
                className="body-secondary-info-14pt"
                style={{ color: "var(--unnamed-color-707070)" }}
              >
                Insurance Provider
              </p>
              <p
                className="body-emphasized-14pt"
                style={{ color: "var(--unnamed-color-072635)" }}
              >
                {patientData.insurance_type}
              </p>
            </div>
          </div>
        </div>

        <div
          className="w-full"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <button
            className="py-3 body-emphasized-14pt transition-colors"
            style={{
              backgroundColor: "var(--activestate_bg_1)",
              color: "var(--unnamed-color-072635)",
              border: "none",
              cursor: "pointer",
              width: "12rem",
              borderRadius: "2rem",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "var(--unnamed-color-ffffff)")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "var(--activestate_bg_1)")
            }
          >
            Show All Information
          </button>
        </div>
      </div>

      {/* Lab Results Section */}
      {/* Lab Results Section - Fixed Header with Scrollable Content */}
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
          <h3
            className="inner-card-title-18pt"
            style={{ color: "var(--unnamed-color-072635)" }}
          >
            Lab Results
          </h3>
        </div>

        {/* Scrollable Lab Results Content */}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            minHeight: 0,
          }}
        >
          <div className="space-y-3">
            {patientData.lab_results?.map((result, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: "var(--unnamed-color-ffffff)",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "var(--unnamed-color-ededed)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    "var(--unnamed-color-ffffff)")
                }
              >
                <span
                  className="body-regular-14"
                  style={{ color: "var(--unnamed-color-072635)" }}
                >
                  {result}
                </span>
                <img
                  src="/download_FILL0_wght300_GRAD0_opsz24.svg"
                  alt="Download"
                  style={{
                    width: "20px",
                    height: "20px",
                    cursor: "pointer",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;

import React from "react";
import { Home, Users, Calendar, MessageSquare, CreditCard } from "lucide-react";

const Header = () => {
  return (
    <header
      className="px-6 py-4"
      style={{
        backgroundColor: "var(--unnamed-color-ffffff)",
        marginTop: "10px",
        marginLeft: "15px",
        marginRight: "15px",
        borderRadius: "50px",
        border: "1px solid var(--unnamed-color-ededed)",
        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div className="flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-2">
          <img
            src="/TestLogo.svg"
            alt="TestLogo"
            style={{ height: "50px", width: "250px" }}
          />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="#"
            className="flex items-center space-x-2 body-regular-14 transition-colors"
            style={{
              textDecoration: "none",
              color: "var(--unnamed-color-707070)",
            }}
          >
            <Home size={20} />
            <span>Overview</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 body-emphasized-14pt px-4 py-2 rounded-full"
            style={{
              textDecoration: "none",
              color: "var(--unnamed-color-072635)",
              backgroundColor: "var(--activestate_bg_2)",
            }}
          >
            <Users size={20} />
            <span>Patients</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 body-regular-14 transition-colors"
            style={{
              textDecoration: "none",
              color: "var(--unnamed-color-707070)",
            }}
          >
            <Calendar size={20} />
            <span>Schedule</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 body-regular-14 transition-colors"
            style={{
              textDecoration: "none",
              color: "var(--unnamed-color-707070)",
            }}
          >
            <MessageSquare size={20} />
            <span>Message</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 body-regular-14 transition-colors"
            style={{
              textDecoration: "none",
              color: "var(--unnamed-color-707070)",
            }}
          >
            <CreditCard size={20} />
            <span>Transactions</span>
          </a>
        </nav>

        {/* User Profile */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <img
              src="/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"
              alt="Dr. Jose Simmons"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="text-right">
              <p
                className="body-emphasized-14pt"
                style={{ color: "var(--unnamed-color-072635)" }}
              >
                Dr. Jose Simmons
              </p>
              <p className="body-secondary-info-14pt">General Practitioner</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <img src="settings_FILL0_wght300_GRAD0_opsz24.svg" />
            <img src="more_vert_FILL0_wght300_GRAD0_opsz24.svg" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

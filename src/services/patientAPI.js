// API configuration - Using proxy
const API_BASE_URL = "/api";
const API_USERNAME = "coalition";
const API_PASSWORD = "skills-test";

// Create basic auth header
const createAuthHeader = () => {
  const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);
  return `Basic ${credentials}`;
};

// Headers with authentication for proxy
const defaultHeaders = {
  Authorization: createAuthHeader(),
  "Content-Type": "application/json",
  Accept: "application/json",
  coalition: "skills-test",
};

// Fetch all patients data
export const fetchPatientsData = async () => {
  console.log("Fetching patients via proxy from:", API_BASE_URL);

  try {
    const response = await fetch(API_BASE_URL, {
      method: "GET",
      headers: defaultHeaders,
    });

    console.log("Proxy response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error response body:", errorText);
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("SUCCESS: Received", data.length, "patients");
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

// Rest of your code remains the same...
export const transformPatientData = (apiData) => {
  if (!apiData || !Array.isArray(apiData)) {
    console.error("Invalid API data received:", apiData);
    return { patientsList: [], selectedPatient: null };
  }

  const patientsList = apiData.map((patient, index) => ({
    id: index + 1,
    name: patient.name,
    gender: patient.gender,
    age: patient.age,
    avatar: patient.profile_picture,
    isActive: patient.name === "Jessica Taylor",
  }));

  const jessicaTaylor = apiData.find(
    (patient) => patient.name === "Jessica Taylor"
  );

  return {
    patientsList,
    selectedPatient: jessicaTaylor || apiData[0],
    allPatientsData: apiData,
  };
};

export const findPatientByName = (patientsData, patientName) => {
  return patientsData.find((patient) => patient.name === patientName);
};

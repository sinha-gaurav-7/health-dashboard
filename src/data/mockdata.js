export const patientData = {
  name: "Jessica Taylor",
  gender: "Female",
  age: 28,
  profile_picture: "https://fedskillstest.ct.digital/4.png",
  date_of_birth: "08/23/1996",
  phone_number: "(415) 555-1234",
  emergency_contact: "(415) 555-5678",
  insurance_type: "Sunrise Health Assurance",
  diagnosis_history: [
    {
      month: "March",
      year: 2024,
      blood_pressure: {
        systolic: {
          value: 160,
          levels: "Higher than Average",
        },
        diastolic: {
          value: 78,
          levels: "Lower than Average",
        },
      },
      heart_rate: {
        value: 78,
        levels: "Lower than Average",
      },
      respiratory_rate: {
        value: 20,
        levels: "Normal",
      },
      temperature: {
        value: 98.6,
        levels: "Normal",
      },
    },
    {
      month: "February",
      year: 2024,
      blood_pressure: {
        systolic: {
          value: 119,
          levels: "Normal",
        },
        diastolic: {
          value: 73,
          levels: "Lower than Average",
        },
      },
      heart_rate: {
        value: 99,
        levels: "Normal",
      },
      respiratory_rate: {
        value: 25,
        levels: "Normal",
      },
      temperature: {
        value: 98,
        levels: "Normal",
      },
    },
    {
      month: "January",
      year: 2024,
      blood_pressure: {
        systolic: {
          value: 128,
          levels: "Higher than Average",
        },
        diastolic: {
          value: 86,
          levels: "Lower than Average",
        },
      },
      heart_rate: {
        value: 82,
        levels: "Normal",
      },
      respiratory_rate: {
        value: 22,
        levels: "Normal",
      },
      temperature: {
        value: 103,
        levels: "Higher than Average",
      },
    },
    {
      month: "December",
      year: 2023,
      blood_pressure: {
        systolic: {
          value: 91,
          levels: "Normal",
        },
        diastolic: {
          value: 111,
          levels: "Normal",
        },
      },
      heart_rate: {
        value: 83,
        levels: "Normal",
      },
      respiratory_rate: {
        value: 14,
        levels: "Normal",
      },
      temperature: {
        value: 101,
        levels: "Higher than Average",
      },
    },
    {
      month: "November",
      year: 2023,
      blood_pressure: {
        systolic: {
          value: 173,
          levels: "Higher than Average",
        },
        diastolic: {
          value: 103,
          levels: "Normal",
        },
      },
      heart_rate: {
        value: 83,
        levels: "Normal",
      },
      respiratory_rate: {
        value: 16,
        levels: "Normal",
      },
      temperature: {
        value: 103,
        levels: "Higher than Average",
      },
    },
    {
      month: "October",
      year: 2023,
      blood_pressure: {
        systolic: {
          value: 125,
          levels: "Higher than Average",
        },
        diastolic: {
          value: 103,
          levels: "Normal",
        },
      },
      heart_rate: {
        value: 93,
        levels: "Normal",
      },
      respiratory_rate: {
        value: 19,
        levels: "Normal",
      },
      temperature: {
        value: 97,
        levels: "Normal",
      },
    },
  ],
  diagnostic_list: [
    {
      name: "Hypertension",
      description: "Chronic high blood pressure",
      status: "Under Observation",
    },
    {
      name: "Type 2 Diabetes",
      description: "Insulin resistance and elevated blood sugar",
      status: "Cured",
    },
    {
      name: "Asthma",
      description: "Recurrent episodes of bronchial constriction",
      status: "Inactive",
    },
    {
      name: "Osteoarthritis",
      description: "Degenerative joint disease",
      status: "Untreated",
    },
  ],
  lab_results: ["Blood Tests", "CT Scans", "Radiology Reports", "X-Rays"],
};

// Mock patient list for sidebar
export const patientsList = [
  {
    id: 1,
    name: "Emily Williams",
    gender: "Female",
    age: 18,
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: 2,
    name: "Ryan Johnson",
    gender: "Male",
    age: 45,
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: 3,
    name: "Brandon Mitchell",
    gender: "Male",
    age: 36,
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    name: "Jessica Taylor",
    gender: "Female",
    age: 28,
    avatar: "https://fedskillstest.ct.digital/4.png",
    isActive: true,
  },
  {
    id: 5,
    name: "Samantha Johnson",
    gender: "Female",
    age: 56,
    avatar: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    id: 6,
    name: "Ashley Martinez",
    gender: "Female",
    age: 54,
    avatar: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: 7,
    name: "Olivia Brown",
    gender: "Female",
    age: 32,
    avatar: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    id: 8,
    name: "Tyler Davis",
    gender: "Male",
    age: 19,
    avatar: "https://randomuser.me/api/portraits/men/8.jpg",
  },
];

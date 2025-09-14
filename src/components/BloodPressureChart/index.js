import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { ChevronDown } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const BloodPressureChart = ({ patientData }) => {
  // Process diagnosis history for chart data
  const processChartData = () => {
    if (
      !patientData?.diagnosis_history ||
      patientData.diagnosis_history.length === 0
    ) {
      return {
        labels: [],
        systolicData: [],
        diastolicData: [],
      };
    }

    // Take first 6 months
    const last6Months = patientData.diagnosis_history.slice(0, 6).reverse();

    const labels = last6Months.map((entry) => {
      const monthShort = entry.month.substring(0, 3);
      return `${monthShort} ${entry.year}`;
    });

    const systolicData = last6Months.map(
      (entry) => entry.blood_pressure.systolic.value
    );
    const diastolicData = last6Months.map(
      (entry) => entry.blood_pressure.diastolic.value
    );

    return { labels, systolicData, diastolicData };
  };

  const { labels, systolicData, diastolicData } = processChartData();

  // Chart configuration
  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "#E91E63",
        backgroundColor: "#E91E63",
        pointBackgroundColor: "#E91E63",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 3,
        pointRadius: 8,
        pointHoverRadius: 10,
        borderWidth: 4,
        tension: 0.4,
        fill: false,
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "#8E24AA",
        backgroundColor: "#8E24AA",
        pointBackgroundColor: "#8E24AA",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 3,
        pointRadius: 8,
        pointHoverRadius: 10,
        borderWidth: 4,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#1f2937",
        bodyColor: "#4b5563",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        cornerRadius: 12,
        displayColors: true,
        titleFont: {
          size: 14,
          weight: "bold",
        },
        bodyFont: {
          size: 13,
        },
        padding: 16,
        boxPadding: 8,
        usePointStyle: true,
        callbacks: {
          title: function (context) {
            return context[0].label;
          },
          label: function (context) {
            return `${context.dataset.label}: ${context.parsed.y} mmHg`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#6b7280",
          font: {
            size: 12,
            weight: "500",
          },
          padding: 8,
        },
      },
      y: {
        min: 60,
        max: 180,
        grid: {
          color: "rgba(0, 0, 0, 0.04)",
          lineWidth: 1,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#6b7280",
          font: {
            size: 12,
          },
          stepSize: 20,
          padding: 12,
          callback: function (value) {
            return value;
          },
        },
      },
    },
    elements: {
      point: {
        hoverBackgroundColor: "#ffffff",
        hoverBorderWidth: 4,
      },
    },
  };

  // Get current values
  const currentSystolic =
    patientData?.diagnosis_history?.[0]?.blood_pressure?.systolic?.value || 160;
  const currentDiastolic =
    patientData?.diagnosis_history?.[0]?.blood_pressure?.diastolic?.value || 78;

  // Get current levels
  const currentData = patientData?.diagnosis_history?.[0];
  const systolicLevel =
    currentData?.blood_pressure?.systolic?.levels || "Higher than Average";
  const diastolicLevel =
    currentData?.blood_pressure?.diastolic?.levels || "Lower than Average";

  return (
    <div className="rounded-lg p-6 mb-6" style={{ backgroundColor: "#F4F0FE" }}>
      <div className="flex">
        {/* Left Container - Chart Area */}
        <div style={{ width: "calc(100% - 160px)" }}>
          {/* Header Row */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Blood Pressure
            </h2>
            <div
              className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer hover:text-gray-900 transition-colors"
              style={{ paddingRight: "50px" }}
            >
              <span>Last 6 months</span>
              <ChevronDown size={16} />
            </div>
          </div>

          {/* Chart */}
          <div className="h-64">
            {labels.length > 0 ? (
              <Line data={data} options={options} />
            ) : (
              <div className="h-full flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-500">
                  No blood pressure data available
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Container - Values */}
        <div style={{ width: "160px" }} className="pl-6 pt-12">
          {/* Systolic */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: "#E91E63" }}
              ></div>
              <span className="text-sm font-medium text-gray-700">
                Systolic
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentSystolic}
            </div>
            <div className="flex items-center">
              <div className="mr-2">
                <img
                  src="ArrowUp.svg"
                  style={{ height: "10px", width: "10px" }}
                />
              </div>
              <span className="text-xs text-gray-600">{systolicLevel}</span>
            </div>
          </div>

          {/* Diastolic */}
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: "#8E24AA" }}
              ></div>
              <span className="text-sm font-medium text-gray-700">
                Diastolic
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentDiastolic}
            </div>
            <div className="flex items-center">
              <div className="mr-2">
                <img
                  src="ArrowDown.svg"
                  style={{ height: "10px", width: "10px" }}
                />
              </div>
              <span className="text-xs text-gray-600">{diastolicLevel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;

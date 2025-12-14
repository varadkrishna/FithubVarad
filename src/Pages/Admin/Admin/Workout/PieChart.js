import React from "react";
import Chart from "react-apexcharts";

export default function ApexChart() {
  return React.createElement(Chart, {
    type: "pie",
    series: [80, 30, 150],
    options: {
      labels: ["Program", "Others", "Workout"],
      legend: {
        show: false
      },
      colors: ["#7c3aed", "#FF5733", "#c4b5fd"]
    },
    height:"330"
  });
}

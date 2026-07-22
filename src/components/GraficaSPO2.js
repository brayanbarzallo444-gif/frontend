import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function GraficaSPO2({ data }) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Monitoreo SPO2 en Tiempo Real',
      },
    },
    scales: {
      y: {
        min: 85,
        max: 100,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const chartData = {
    labels: data.map((_, i) => 't' + (i + 1)),
    datasets: [
      {
        label: 'SPO2 (%)',
        data: data,
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.2)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return <Line options={options} data={chartData} />;
}

export default GraficaSPO2;

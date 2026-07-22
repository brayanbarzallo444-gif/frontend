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

function GraficaBMP({ data }) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Monitoreo de Presión Arterial en Tiempo Real',
      },
    },
    scales: {
      y: {
        min: 40,
        max: 100,
        ticks: {
          stepSize: 10,
        },
      },
    },
  };

  const chartData = {
    labels: data.map((_, i) => 't' + (i + 1)),
    datasets: [
      {
        label: 'BMP (mmHg)',
        data: data,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return <Line options={options} data={chartData} />;
}

export default GraficaBMP;

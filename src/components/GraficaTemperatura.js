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

function GraficaTemperatura({ data }) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Monitoreo de Temperatura en Tiempo Real',
      },
    },
    scales: {
      y: {
        min: 35,
        max: 38,
        ticks: {
          stepSize: 0.5,
        },
      },
    },
  };

  const chartData = {
    labels: data.map((_, i) => 't' + (i + 1)),
    datasets: [
      {
        label: 'Temperatura (°C)',
        data: data,
        borderColor: 'rgb(255, 159, 64)',
        backgroundColor: 'rgba(255, 159, 64, 0.2)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return <Line options={options} data={chartData} />;
}

export default GraficaTemperatura;

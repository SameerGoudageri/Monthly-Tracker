import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useTheme } from '../context/ThemeContext';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const SpendingChart = ({ subscriptions }) => {
    const { isDarkMode } = useTheme();

    const data = {
        labels: subscriptions.map(sub => sub.name),
        datasets: [
            {
                label: 'Monthly Cost (₹)',
                data: subscriptions.map(sub => sub.monthly_cost),
                backgroundColor: 'rgba(79, 70, 229, 0.8)',
                borderRadius: 8,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                titleColor: isDarkMode ? '#f3f4f6' : '#111827',
                bodyColor: isDarkMode ? '#f3f4f6' : '#111827',
                borderColor: 'rgba(79, 70, 229, 0.2)',
                borderWidth: 1,
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                },
                ticks: {
                    color: isDarkMode ? '#9ca3af' : '#6b7280',
                }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: isDarkMode ? '#9ca3af' : '#6b7280',
                }
            }
        }
    };

    return (
        <div className="h-64 w-full">
            <Bar data={data} options={options} />
        </div>
    );
};

export default SpendingChart;

import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'
const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-AF', {
    style: 'currency',
    currency: 'AFN',
    maximumFractionDigits: 0,
  }).format(value)
}

import { Bar, Pie } from 'react-chartjs-2'
import { useTranslation } from 'react-i18next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const IncomeExpenseChart = ({ type = 'bar', data, title }) => {
  const { t } = useTranslation()

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: !!title,
        text: title,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return formatCurrency(value)
          }
        }
      }
    }
  }

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: !!title,
        text: title,
      },
    },
  }

  if (type === 'pie') {
    return <Pie options={pieOptions} data={data} />
  }

  return <Bar options={barOptions} data={data} />
}

export default IncomeExpenseChart
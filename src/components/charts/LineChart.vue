<script setup lang="ts">
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

interface Props {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    borderColor?: string
    backgroundColor?: string
    fill?: boolean
    tension?: number
  }>
  title?: string
  height?: number
}

const props = withDefaults(defineProps<Props>(), {
  height: 300,
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: {
        font: {
          family: "var(--font-family-sans)",
          size: 12,
        },
        color: '#2f4a2a',
        padding: 15,
        usePointStyle: true,
      },
    },
    title: {
      display: !!props.title,
      text: props.title,
      font: {
        family: "var(--font-family-serif)",
        size: 18,
        weight: 700,
      },
      color: '#2f4a2a',
      padding: 20,
    },
    tooltip: {
      backgroundColor: '#2f4a2a',
      titleFont: {
        family: "var(--font-family-sans)",
        size: 12,
        weight: 'bold' as const,
      },
      bodyFont: {
        family: "var(--font-family-sans)",
        size: 11,
      },
      padding: 12,
      cornerRadius: 6,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'var(--color-neutral-100)',
      },
      title: {
        display: true,
        text: '$k',
      },
      ticks: {
        font: {
          family: "var(--font-family-sans)",
          size: 11,
        },
        color: '#2f4a2a',
        callback: function(value: any) {
          return value
        },
      },
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: {
          family: "var(--font-family-sans)",
          size: 11,
        },
        color: '#2f4a2a',
      },
    },
  },
}))

const chartData = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map((dataset) => ({
    ...dataset,
    borderColor: dataset.borderColor || '#2f4a2a',
    backgroundColor: dataset.backgroundColor || 'rgba(47, 74, 42, 0.1)',
    borderWidth: 2,
    fill: dataset.fill !== false,
    tension: dataset.tension || 0.4,
    pointRadius: 4,
    pointHoverRadius: 6,
    pointBackgroundColor: dataset.borderColor || '#2f4a2a',
    pointBorderColor: 'white',
    pointBorderWidth: 2,
  })),
}))
</script>

<template>
  <div class="chart-container" :style="{ height: `${height}px` }">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
}
</style>

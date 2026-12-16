<script setup lang="ts">
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface Props {
  labels: string[]
  datasets: Array<{
    label: string
    data: number[]
    backgroundColor?: string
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
  indexAxis: 'x' as const,
  scales: {
    x: {
      stacked: true,
      grid: {
        display: false,
      },
      ticks: {
        font: {
          family: 'var(--font-family-sans)',
          size: 11,
        },
        color: '#2f4a2a',
      },
    },
    y: {
      stacked: true,
      grid: {
        color: 'var(--color-neutral-100)',
      },
      ticks: {
        font: {
          family: 'var(--font-family-sans)',
          size: 11,
        },
        color: '#2f4a2a',
      },
    },
  },
  plugins: {
    legend: {
      display: true,
      labels: {
        font: {
          family: 'var(--font-family-sans)',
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
        family: 'var(--font-family-serif)',
        size: 18,
        weight: 700,
      },
      color: '#2f4a2a',
      padding: 20,
    },
    tooltip: {
      backgroundColor: '#2f4a2a',
      titleFont: {
        family: 'var(--font-family-sans)',
        size: 12,
        weight: 'bold' as const,
      },
      bodyFont: {
        family: 'var(--font-family-sans)',
        size: 11,
      },
      padding: 12,
      cornerRadius: 6,
    },
  },
}))

const chartData = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map((dataset, index) => ({
    ...dataset,
    backgroundColor: dataset.backgroundColor || [
      '#5e8c3a',
      '#f2789f',
      '#17a9a4',
    ][index % 3],
    borderRadius: 0,
    borderSkipped: false,
  })),
}))
</script>

<template>
  <div class="chart-container" :style="{ height: `${height}px` }">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
}
</style>

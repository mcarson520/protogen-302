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
  indexAxis?: 'x' | 'y'
}

const props = withDefaults(defineProps<Props>(), {
  height: 300,
  indexAxis: 'x',
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: props.indexAxis,
  plugins: {
    legend: {
      display: true,
      labels: {
        font: {
          family: "var(--font-family-sans)",
          size: 12,
        },
        color: 'var(--color-neutral-900)',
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
        weight: 'bold',
      },
      color: 'var(--color-neutral-900)',
      padding: 20,
    },
    tooltip: {
      backgroundColor: 'rgba(47, 74, 42, 0.9)',
      titleFont: {
        family: "var(--font-family-sans)",
        size: 12,
        weight: 'bold',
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
      grid: {
        color: 'var(--color-neutral-100)',
      },
      ticks: {
        font: {
          family: "var(--font-family-sans)",
          size: 11,
        },
        color: 'var(--color-neutral-600)',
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
        color: 'var(--color-neutral-600)',
      },
    },
  },
}))

const chartData = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map((dataset, index) => ({
    ...dataset,
    backgroundColor: dataset.backgroundColor || [
      'var(--matcha-600)',
      'var(--flamingo)',
      'var(--teal)',
      'var(--matcha-300)',
    ][index % 4],
    borderRadius: 6,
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

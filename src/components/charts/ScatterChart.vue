<script setup lang="ts">
import { computed } from 'vue'
import { Scatter } from 'vue-chartjs'
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(LinearScale, PointElement, Title, Tooltip, Legend)

interface Props {
  xLabel: string
  yLabel: string
  datasets: Array<{
    label: string
    data: Array<{ x: number; y: number; label?: string }>
    backgroundColor?: string
    borderColor?: string
  }>
  title?: string
  height?: number
}

const props = withDefaults(defineProps<Props>(), {
  height: 350,
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      labels: {
        font: {
          family: 'var(--font-family-sans)',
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
        family: 'var(--font-family-serif)',
        size: 18,
        weight: 700,
      },
      color: 'var(--color-neutral-900)',
      padding: 20,
    },
    tooltip: {
      backgroundColor: 'var(--matcha-900)',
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
      callbacks: {
        label(context: any) {
          const data = context.raw
          return `${data.label || ''}: (${data.x.toFixed(1)}, ${data.y.toFixed(1)})`
        },
      },
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: props.xLabel,
        font: {
          weight: 700,
          color: 'var(--matcha-900)',
        },
        color: 'var(--matcha-900)',
      },
      grid: {
        color: 'var(--color-neutral-100)',
      },
      ticks: {
        font: {
          family: 'var(--font-family-sans)',
          size: 11,
        },
        color: 'var(--matcha-900)',
      },
    },
    y: {
      title: {
        display: true,
        text: props.yLabel,
        font: {
          weight: 700,
          color: 'var(--matcha-900)',
        },
        color: 'var(--matcha-900)',
      },
      grid: {
        color: 'var(--color-neutral-100)',
      },
      ticks: {
        font: {
          family: 'var(--font-family-sans)',
          size: 11,
        },
        color: 'var(--matcha-900)',
      },
    },
  },
}))

const chartData = computed(() => ({
  datasets: props.datasets.map((dataset) => ({
    ...dataset,
    backgroundColor: dataset.backgroundColor || 'rgba(94, 140, 58, 0.6)',
    borderColor: dataset.borderColor || 'var(--matcha-600)',
    borderWidth: 1,
    pointRadius: 6,
    pointHoverRadius: 8,
  })),
}))
</script>

<template>
  <div class="chart-container" :style="{ height: `${height}px` }">
    <Scatter :data="chartData" :options="chartOptions" />
  </div>
</template>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
}
</style>

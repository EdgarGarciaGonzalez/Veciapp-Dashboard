<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>
        <span class="pulse-dot" />
        {{ title }}
      </ion-card-title>
      <ion-card-subtitle>{{ subtitle }}</ion-card-subtitle>
    </ion-card-header>
    <ion-card-content>
      <div class="rt-header">
        <div v-for="metric in metrics" :key="metric.key" class="rt-metric">
          <span class="rt-value" :style="{ color: metric.color }">{{ liveValues[metric.key] }}{{ metric.unit }}</span>
          <span class="rt-label">{{ metric.label }}</span>
        </div>
      </div>
      <div style="position:relative; height:120px; margin-top:8px;">
        <canvas :id="canvasId" />
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/vue'
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler } from 'chart.js'
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler)

const props = defineProps({
  canvasId: String,
  title: String,
  subtitle: String,
  metrics: Array   // [{ key, label, color, unit, min, max }]
})

const SIZE = 30
const liveValues = ref({})
const seriesData = {}

props.metrics.forEach(m => {
  const v = Math.round(m.min + Math.random() * (m.max - m.min))
  liveValues.value[m.key] = v
  seriesData[m.key] = Array.from({ length: SIZE }, () => Math.round(m.min + Math.random() * (m.max - m.min)))
})

let chart, timer

onMounted(() => {
  const ctx = document.getElementById(props.canvasId)
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: Array(SIZE).fill(''),
      datasets: props.metrics.map(m => ({
        data: [...seriesData[m.key]],
        borderColor: m.color,
        backgroundColor: m.color + '18',
        fill: true, tension: 0.4, pointRadius: 0
      }))
    },
    options: {
      responsive: true, maintainAspectRatio: false, animation: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { display: false },
        y: { min: 0, max: props.metrics[0].max + 20, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 9 } } }
      }
    }
  })

  timer = setInterval(() => {
    props.metrics.forEach((m, i) => {
      const v = Math.round(m.min + Math.random() * (m.max - m.min))
      liveValues.value[m.key] = v
      seriesData[m.key].shift()
      seriesData[m.key].push(v)
      chart.data.datasets[i].data = [...seriesData[m.key]]
    })
    chart.update('none')
  }, 1200)
})

onUnmounted(() => { clearInterval(timer); chart?.destroy() })
</script>

<style scoped>
.pulse-dot {
  display: inline-block; width: 8px; height: 8px; border-radius: 50%;
  background: #3B6D11; margin-right: 6px; vertical-align: middle;
  animation: pulse 1.5s infinite;
}
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(1.4)} }
.rt-header  { display: flex; gap: 20px; margin-bottom: 4px; }
.rt-metric  { display: flex; flex-direction: column; }
.rt-value   { font-size: 22px; font-weight: 700; }
.rt-label   { font-size: 10px; color: #6b7280; }
</style>

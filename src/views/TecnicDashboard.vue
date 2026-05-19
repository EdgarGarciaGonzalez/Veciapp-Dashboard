<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>VeciApp · Dashboard Tècnic</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- KPIs -->
      <p class="section-label">Indicadors tècnics</p>
      <div class="kpi-grid">
        <KpiCard
          v-for="k in kpisTecnic" :key="k.label"
          :label="k.label" :value="k.value" :delta="k.delta" :up="k.up"
        />
      </div>

      <!-- G6: Gràfic propi — latència endpoints -->
      <p class="section-label">Latència per endpoint</p>
      <CustomBarChart
        title="Temps de resposta API"
        subtitle="Gràfic propi · vermell &gt; 250ms, verd &lt; 150ms"
        :items="latencies"
        unit="ms"
      />

      <!-- G7: Chart.js — barres errors per versió -->
      <p class="section-label">Errors per versió</p>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Crashes i Warnings per versió</ion-card-title>
          <ion-card-subtitle>Chart.js · barres agrupades</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <div class="legend-row">
            <span class="leg"><span class="leg-dot" style="background:#E24B4A"></span>Crashes</span>
            <span class="leg"><span class="leg-dot" style="background:#BA7517"></span>Warnings</span>
          </div>
          <div style="position:relative;height:180px;">
            <Bar :data="chartjsErrorsData" :options="chartjsErrorsOptions" />
          </div>
        </ion-card-content>
      </ion-card>

      <!-- G8: Apexchart — radar cobertura tests -->
      <p class="section-label">Cobertura de tests</p>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Cobertura per mòdul</ion-card-title>
          <ion-card-subtitle>ApexCharts · radar · objectiu 80%</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <apexchart
            type="radar"
            :options="apexRadarOptions"
            :series="apexRadarSeries"
            height="230"
          />
        </ion-card-content>
      </ion-card>

      <!-- G9: ECharts — barres rendiment API per hora -->
      <p class="section-label">Rendiment API per franja horària</p>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Latència mitjana per hora del dia</ion-card-title>
          <ion-card-subtitle>ECharts · codificació per color de risc</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <div class="legend-row">
            <span class="leg"><span class="leg-dot" style="background:#3B6D11"></span>&lt;150ms</span>
            <span class="leg"><span class="leg-dot" style="background:#BA7517"></span>150–250ms</span>
            <span class="leg"><span class="leg-dot" style="background:#E24B4A"></span>&gt;250ms</span>
          </div>
          <v-chart :option="echartHoraOption" style="height:200px;width:100%" autoresize />
        </ion-card-content>
      </ion-card>

      <!-- G10: Temps real — CPU i memòria -->
      <p class="section-label">Recursos del servidor en temps real</p>
      <RealtimeChart
        canvas-id="rt-tecnic"
        title="CPU i Memòria del servidor"
        subtitle="Temps real · actualització cada 1.2s"
        :metrics="[
          { key:'cpu', label:'CPU',     color:'#E24B4A', unit:'%', min:20, max:80 },
          { key:'mem', label:'Memòria', color:'#BA7517', unit:'%', min:50, max:85 }
        ]"
      />

      <div style="height:16px" />
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/vue'
import { Bar } from 'vue-chartjs'
import { Chart, BarController, BarElement, LinearScale, CategoryScale, Tooltip } from 'chart.js'
Chart.register(BarController, BarElement, LinearScale, CategoryScale, Tooltip)

import KpiCard        from '@/components/KpiCard.vue'
import CustomBarChart from '@/components/CustomBarChart.vue'
import RealtimeChart  from '@/components/RealtimeChart.vue'

import {
  kpisTecnic, latencies,
  chartjsErrorsData, chartjsErrorsOptions,
  apexRadarSeries, apexRadarOptions,
  echartHoraOption
} from '@/data/mockData.js'
</script>

<style scoped>
.section-label {
  font-size: 11px; font-weight: 600; color: #6b7280;
  text-transform: uppercase; letter-spacing: 0.06em;
  margin: 14px 16px 2px;
}
.kpi-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 0;
}
.legend-row { display: flex; gap: 14px; margin-bottom: 8px; flex-wrap: wrap; }
.leg        { display: flex; align-items: center; gap: 4px; font-size: 11px; color: #6b7280; }
.leg-dot    { width: 10px; height: 10px; border-radius: 2px; flex-shrink: 0; }
</style>

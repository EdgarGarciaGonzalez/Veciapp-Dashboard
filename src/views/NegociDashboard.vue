<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>VeciApp · Dashboard Negoci</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- KPIs -->
      <p class="section-label">Indicadors clau</p>
      <div class="kpi-grid">
        <KpiCard
          v-for="k in kpisNegoci" :key="k.label"
          :label="k.label" :value="k.value" :delta="k.delta" :up="k.up"
        />
      </div>

      <!-- G1: Gràfic propi -->
      <p class="section-label">Tipus d'incidència (últims 6 mesos)</p>
      <CustomBarChart
        title="Incidències per categoria"
        subtitle="Gràfic propi · barres horitzontals"
        :items="incidencies"
      />

      <!-- G2: Chart.js — línia usuaris nous -->
      <p class="section-label">Evolució d'usuaris nous</p>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Nous registres mensuals 2025</ion-card-title>
          <ion-card-subtitle>Chart.js · línia + objectiu</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <div class="legend-row">
            <span class="leg"><span class="leg-dot" style="background:#185FA5"></span>Registres</span>
            <span class="leg"><span class="leg-dot" style="background:#3B6D11;border-radius:0"></span>Objectiu</span>
          </div>
          <div style="position:relative;height:180px;">
            <Line :data="chartjsUsuarisData" :options="chartjsUsuarisOptions" />
          </div>
        </ion-card-content>
      </ion-card>

      <!-- G3: Apexchart — donut comunitats -->
      <p class="section-label">Distribució de comunitats</p>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Tipus de comunitat</ion-card-title>
          <ion-card-subtitle>ApexCharts · donut</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <apexchart
            type="donut"
            :options="apexDonutOptions"
            :series="apexDonutSeries"
            height="220"
          />
        </ion-card-content>
      </ion-card>

      <!-- G4: ECharts — àrea apilada incidències -->
      <p class="section-label">Incidències obertes vs tancades</p>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Evolució incidències 2025</ion-card-title>
          <ion-card-subtitle>ECharts · àrea apilada</ion-card-subtitle>
        </ion-card-header>
        <ion-card-content>
          <v-chart :option="echartAreaOption" style="height:200px;width:100%" autoresize />
        </ion-card-content>
      </ion-card>

      <!-- G5: Temps real — activitat plataforma -->
      <p class="section-label">Activitat en temps real</p>
      <RealtimeChart
        canvas-id="rt-negoci"
        title="Missatges per minut"
        subtitle="Temps real · actualització cada 1.2s"
        :metrics="[{ key:'msg', label:'msg/min ara', color:'#185FA5', unit:'', min:80, max:200 }]"
      />

      <div style="height:16px" />
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/vue'
import { Line } from 'vue-chartjs'
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip } from 'chart.js'
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

import KpiCard        from '@/components/KpiCard.vue'
import CustomBarChart from '@/components/CustomBarChart.vue'
import RealtimeChart  from '@/components/RealtimeChart.vue'

import {
  kpisNegoci, incidencies,
  chartjsUsuarisData, chartjsUsuarisOptions,
  apexDonutSeries, apexDonutOptions,
  echartAreaOption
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
.legend-row { display: flex; gap: 14px; margin-bottom: 8px; }
.leg        { display: flex; align-items: center; gap: 4px; font-size: 11px; color: #6b7280; }
.leg-dot    { width: 10px; height: 10px; border-radius: 2px; flex-shrink: 0; }
</style>

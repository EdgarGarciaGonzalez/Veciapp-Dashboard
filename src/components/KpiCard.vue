<template>
  <ion-card class="kpi-card">
    <ion-card-content>
      <p class="kpi-label">{{ label }}</p>
      <p class="kpi-value">{{ value }}</p>
      <p class="kpi-delta" :class="up ? 'delta-up' : 'delta-down'">
        {{ up ? '↑' : '↓' }} {{ delta }}
      </p>
    </ion-card-content>
  </ion-card>
</template>

<script setup>
import { IonCard, IonCardContent } from '@ionic/vue'
defineProps({ label: String, value: String, delta: String, up: Boolean })
</script>

<style scoped>
.kpi-card ion-card-content { padding: 12px 14px; }
.kpi-label  { font-size: 11px; color: #6b7280; margin: 0 0 4px; }
.kpi-value  { font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 4px; }
.kpi-delta  { font-size: 11px; font-weight: 500; margin: 0; }
.delta-up   { color: #3B6D11; }
.delta-down { color: #E24B4A; }
</style>

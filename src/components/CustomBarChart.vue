<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>{{ title }}</ion-card-title>
      <ion-card-subtitle>{{ subtitle }}</ion-card-subtitle>
    </ion-card-header>
    <ion-card-content>
      <div class="bar-list">
        <div v-for="item in items" :key="item.label" class="bar-row">
          <span class="bar-label">{{ item.label }}</span>
          <div class="bar-track">
            <div class="bar-fill" :style="{ width: pct(item) + '%', background: item.color }" />
          </div>
          <span class="bar-num">{{ item.value }}{{ unit }}</span>
        </div>
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script setup>
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/vue'
const props = defineProps({
  title: String, subtitle: String,
  items: Array,
  unit: { type: String, default: '' }
})
const pct = item => Math.round((item.value / item.max) * 100)
</script>

<style scoped>
.bar-list { display: flex; flex-direction: column; gap: 8px; }
.bar-row  { display: flex; align-items: center; gap: 8px; }
.bar-label{ width: 76px; font-size: 11px; color: #6b7280; text-align: right; flex-shrink: 0; }
.bar-track{ flex: 1; height: 14px; background: #f3f4f6; border-radius: 4px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 4px; transition: width 0.9s cubic-bezier(.4,0,.2,1); }
.bar-num  { width: 42px; font-size: 11px; color: #6b7280; }
</style>

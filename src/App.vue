<template>
  <ion-app>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="negoci" href="/negoci">
          <ion-icon :icon="barChartOutline"></ion-icon>
          <ion-label>Negoci</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="tecnic" href="/tecnic">
          <ion-icon :icon="serverOutline"></ion-icon>
          <ion-label>Tecnic</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-app>
</template>

<script setup>
import {
  IonApp, IonTabs, IonTabBar, IonTabButton,
  IonIcon, IonLabel, IonRouterOutlet
} from '@ionic/vue'
import { barChartOutline, serverOutline } from 'ionicons/icons'
</script>

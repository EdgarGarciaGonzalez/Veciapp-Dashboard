import { createApp } from 'vue'
import { IonicVue } from '@ionic/vue'
import { createRouter, createWebHistory } from '@ionic/vue-router'
import VueApexCharts from 'vue3-apexcharts'
import VChart from 'vue-echarts'
import * as echarts from 'echarts'

import App from './App.vue'
import NegociDashboard from './views/NegociDashboard.vue'
import TecnicDashboard from './views/TecnicDashboard.vue'

import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/text-alignment.css'
import './theme/variables.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/negoci' },
    { path: '/negoci', component: NegociDashboard },
    { path: '/tecnic', component: TecnicDashboard }
  ]
})

const app = createApp(App)
app.use(IonicVue)
app.use(router)
app.use(VueApexCharts)
app.component('v-chart', VChart)

router.isReady().then(() => app.mount('#app'))

# VeciApp Dashboard — Pràctica Visualització de Dades

Dashboard de control per a VeciApp amb **Ionic + Vue**, amb dos panells:
- **Negoci**: KPIs i gràfics orientats a gestors i administradors de comunitats
- **Tècnic**: Mètriques de rendiment i qualitat per a l'equip de desenvolupament

## Tecnologies

| Eina | Ús |
|------|----|
| Ionic 7 + Vue 3 | Framework mòbil |
| Chart.js + vue-chartjs | Gràfics 2 i 7 |
| ApexCharts + vue3-apexcharts | Gràfics 3 i 8 |
| ECharts + vue-echarts | Gràfics 4 i 9 |
| CSS propi | Gràfics 1 i 6 (barres horitzontals) |
| Interval JS | Gràfics 5 i 10 (temps real) |

## Instal·lació i execució

```bash
npm install
npm run dev
```

Obre el navegador a `http://localhost:5173`

## Estructura del projecte

```
src/
├── main.js                  # Punt d'entrada, registre de plugins
├── App.vue                  # Navegació per pestanyes (Tab Bar)
├── theme/
│   └── variables.css        # Variables Ionic i paleta de color
├── data/
│   └── mockData.js          # Totes les dades i opcions dels gràfics
├── components/
│   ├── KpiCard.vue          # Targeta KPI reutilitzable
│   ├── CustomBarChart.vue   # Gràfic propi (barres horitzontals CSS)
│   └── RealtimeChart.vue    # Gràfic temps real (Chart.js + setInterval)
└── views/
    ├── NegociDashboard.vue  # Dashboard de negoci (gràfics 1–5)
    └── TecnicDashboard.vue  # Dashboard tècnic (gràfics 6–10)
```

## Els 10 gràfics

### Dashboard Negoci
| # | Biblioteca | Tipus | KPI |
|---|-----------|-------|-----|
| 1 | **Propi (CSS)** | Barres horitzontals | Incidències per categoria |
| 2 | **Chart.js** | Línia + objectiu | Evolució usuaris nous |
| 3 | **ApexCharts** | Donut | Distribució tipus comunitat |
| 4 | **ECharts** | Àrea apilada | Incidències obertes vs tancades |
| 5 | **Temps real** | Línia live | Activitat msg/min |

### Dashboard Tècnic
| # | Biblioteca | Tipus | KPI |
|---|-----------|-------|-----|
| 6 | **Propi (CSS)** | Barres horitzontals | Latència per endpoint |
| 7 | **Chart.js** | Barres agrupades | Crashes i Warnings per versió |
| 8 | **ApexCharts** | Radar | Cobertura de tests per mòdul |
| 9 | **ECharts** | Barres amb color semàntic | Rendiment API per hora |
| 10 | **Temps real** | Línia live | CPU i memòria del servidor |

## Objectius SMART (10)

### Interns (equip tècnic)
1. Mantenir uptime ≥ 99.5% cada mes fins al desembre 2025
2. Reduir errors JS un 30% cada sprint fins al Q3
3. Assolir cobertura de tests del 80% en tots els mòduls al setembre 2025
4. Reduir temps de resposta de `/payments` per sota de 200ms al juny 2025
5. Mantenir build time CI/CD per sota de 3 minuts per sprint

### Externs (negoci)
6. Assolir 4.000 usuaris actius mensuals abans del juny 2025
7. Resoldre el 90% de les incidències en menys de 48h al Q3
8. Registrar 250 comunitats actives abans de final d'any
9. Obtenir NPS ≥ 70 al quart trimestre 2025
10. Reduir el temps mig de resolució d'incidències a 1.8 dies al desembre

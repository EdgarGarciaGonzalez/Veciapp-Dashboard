// ═══════════════════════════════════════════════════════════════
//  VeciApp Dashboard — Dades mock
// ═══════════════════════════════════════════════════════════════

export const kpisNegoci = [
  { label: 'Usuaris actius (30d)',    value: '3.842', delta: '+12% vs mes anterior', up: true  },
  { label: 'Incidències resoltes',    value: '87%',   delta: '+5pp vs trimestre',    up: true  },
  { label: 'Comunitats registrades', value: '214',   delta: '+18 noves al mes',     up: true  },
  { label: 'Temps resolució mitja',  value: '2.3d',  delta: '+0.4d vs objectiu',    up: false },
  { label: 'NPS veïns',             value: '68',    delta: '+4 punts MoM',         up: true  }
]

export const kpisTecnic = [
  { label: 'Uptime (30d)',          value: '99.7%',  delta: '+0.2pp objectiu',    up: true  },
  { label: 'Errors JS (7d)',        value: '23',     delta: '+8 vs set. passada',  up: false },
  { label: 'Cobertura tests',       value: '74%',    delta: '-6pp objectiu 80%',   up: false },
  { label: 'Temps resposta API',    value: '182ms',  delta: '-24ms vs setmana',    up: true  },
  { label: 'Build time CI/CD',      value: '3m 12s', delta: '-18s vs sprint',      up: true  }
]

export const incidencies = [
  { label: 'Avaries',   value: 312, max: 400, color: '#E24B4A' },
  { label: 'Soroll',    value: 278, max: 400, color: '#BA7517' },
  { label: 'Neteja',    value: 245, max: 400, color: '#185FA5' },
  { label: 'Pagaments', value: 189, max: 400, color: '#3B6D11' },
  { label: 'Reserves',  value: 134, max: 400, color: '#534AB7' }
]

export const chartjsUsuarisData = {
  labels: ['Gen','Feb','Mar','Abr','Mai','Jun','Jul','Ago','Set','Oct','Nov','Des'],
  datasets: [
    {
      label: 'Nous registres',
      data: [180,210,250,290,340,380,360,320,410,450,490,520],
      borderColor: '#185FA5', backgroundColor: 'rgba(24,95,165,0.10)',
      tension: 0.4, fill: true, pointRadius: 3, pointHoverRadius: 6
    },
    {
      label: 'Objectiu mensual',
      data: [200,200,200,200,300,300,300,300,400,400,400,400],
      borderColor: '#3B6D11', borderDash: [6,4], pointRadius: 0, tension: 0, fill: false
    }
  ]
}
export const chartjsUsuarisOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 10 } } },
    y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 10 } } }
  }
}

export const apexDonutSeries  = [48, 31, 21]
export const apexDonutOptions = {
  chart: { type: 'donut', height: 220, toolbar: { show: false } },
  labels: ['Residencial', 'Mixt', 'Comercial'],
  colors: ['#185FA5', '#3B6D11', '#BA7517'],
  legend: { position: 'bottom', fontSize: '11px', fontFamily: 'inherit' },
  plotOptions: {
    pie: { donut: { size: '62%', labels: { show: true,
      total: { show: true, label: 'Comunitats', fontSize: '11px', formatter: () => '214' }
    }}}
  },
  dataLabels: { enabled: false }, stroke: { width: 0 },
  tooltip: { y: { formatter: v => v + '%' } }
}

export const echartAreaOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['Tancades','Obertes'], bottom: 0, textStyle: { fontSize: 11 } },
  grid: { left: 40, right: 10, bottom: 40, top: 10 },
  xAxis: { type: 'category', boundaryGap: false,
    data: ['Gen','Feb','Mar','Abr','Mai','Jun','Jul','Ago','Set','Oct','Nov','Des'],
    axisLabel: { fontSize: 10 } },
  yAxis: { type: 'value', axisLabel: { fontSize: 10 } },
  series: [
    { name: 'Tancades', type: 'line', stack: 'total', smooth: true,
      areaStyle: { opacity: 0.25 }, lineStyle: { color: '#185FA5' }, itemStyle: { color: '#185FA5' },
      data: [120,145,160,155,180,210,195,170,230,250,275,290] },
    { name: 'Obertes', type: 'line', stack: 'total', smooth: true,
      areaStyle: { opacity: 0.25 }, lineStyle: { color: '#E24B4A' }, itemStyle: { color: '#E24B4A' },
      data: [40,35,30,45,25,20,35,50,28,22,18,15] }
  ]
}

export const latencies = [
  { label: '/auth',      value: 45,  max: 400, color: '#3B6D11' },
  { label: '/incidents', value: 182, max: 400, color: '#185FA5' },
  { label: '/chat',      value: 98,  max: 400, color: '#3B6D11' },
  { label: '/payments',  value: 310, max: 400, color: '#E24B4A' },
  { label: '/notifs',    value: 67,  max: 400, color: '#3B6D11' }
]

export const chartjsErrorsData = {
  labels: ['v1.8','v1.9','v2.0','v2.1','v2.2'],
  datasets: [
    { label: 'Crashes',  data: [18,12,8,5,3],   backgroundColor: '#E24B4A', borderRadius: 4 },
    { label: 'Warnings', data: [45,38,29,22,15], backgroundColor: '#BA7517', borderRadius: 4 }
  ]
}
export const chartjsErrorsOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 10 } } },
    y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 10 } } }
  }
}

export const apexRadarSeries  = [{ name: 'Cobertura %', data: [88,72,65,80,55,70] }]
export const apexRadarOptions = {
  chart: { type: 'radar', height: 230, toolbar: { show: false } },
  xaxis: { categories: ['Auth','Incidents','Chat','Payments','Notifs','Community'],
    labels: { style: { fontSize: '10px' } } },
  yaxis: { show: false, max: 100 },
  colors: ['#185FA5'],
  markers: { size: 4, colors: ['#185FA5'] },
  fill: { opacity: 0.15 }, stroke: { width: 2 },
  plotOptions: { radar: { polygons: { strokeColors: '#e5e7eb', connectorColors: '#e5e7eb' } } },
  dataLabels: { enabled: true, style: { fontSize: '10px', colors: ['#185FA5'] }, background: { enabled: false } },
  tooltip: { y: { formatter: v => v + '%' } }
}

const horaLabels = ['0h','2h','4h','6h','8h','10h','12h','14h','16h','18h','20h','22h']
const horaMsData = [85,70,65,80,210,280,260,290,310,285,195,130]
export const echartHoraOption = {
  tooltip: { trigger: 'axis', formatter: p => p[0].axisValue + ': ' + p[0].value + 'ms' },
  grid: { left: 48, right: 10, bottom: 30, top: 10 },
  xAxis: { type: 'category', data: horaLabels, axisLabel: { fontSize: 10 } },
  yAxis: { type: 'value', axisLabel: { formatter: '{value}ms', fontSize: 10 } },
  series: [{
    type: 'bar', barMaxWidth: 28,
    data: horaMsData.map(v => ({
      value: v,
      itemStyle: { color: v > 250 ? '#E24B4A' : v > 150 ? '#BA7517' : '#3B6D11', borderRadius: [4,4,0,0] }
    }))
  }]
}

/* ============================================================================
 * METAVISTA_CONFIG — edita SOLO este archivo para actualizar contacto, cobro y planes.
 * Sustituye los valores marcados como PENDIENTE por tu usuario de Telegram
 * y tu dirección de Bitcoin reales.
 * ========================================================================== */
const METAVISTA_CONFIG = {
  // Usuario de Telegram (con @). PENDIENTE: sustituir por tu usuario real.
  telegramHandle: "@tu_telegram_metavista",
  // Enlace de Telegram. PENDIENTE: sustituir por tu enlace real (https://t.me/<usuario>).
  telegramUrl: "https://t.me/tu_telegram_metavista",

  // Dirección pública de Bitcoin para recibir pagos. PENDIENTE: insertar tu dirección BTC.
  btcAddress: "bc1q..._TU_DIRECCION_BTC_AQUI",

  // Fuente pública de telemetría en vivo (modo paper trading / simulación).
  statusUrl: "https://carlosbasic84-prog.github.io/paper-bots-dashboard/status.json",
  dashboardUrl: "https://carlosbasic84-prog.github.io/paper-bots-dashboard/",
  refreshMs: 60000,

  // Bots destacados (se muestran primero en la vista "Destacados").
  featuredBots: ["quant-edge-desk", "hl-perp-desk", "six-rules-desk", "hedgefund-5repos-desk"],

  // Planes de EJEMPLO (editables): ajusta nombres, precios y características.
  plans: [
    {
      name: "Starter",
      tagline: "1 bot",
      price: "desde $99",
      period: "/ mes · o $249 licencia",
      note: "Pago único o mensual en BTC",
      features: [
        "Acceso a 1 bot a elegir del catálogo",
        "Despliegue guiado en paper o con API Wallet de solo trading",
        "Acceso al dashboard público en vivo",
        "Soporte por Telegram"
      ],
      cta: "Consultar Starter",
      highlighted: false
    },
    {
      name: "Pro Desk",
      tagline: "Estrategias validadas + soporte",
      price: "desde $299",
      period: "/ mes",
      note: "Precio orientativo · se confirma por Telegram",
      features: [
        "Acceso a las estrategias con validación fuera de muestra",
        "Informes de backtest y métricas de riesgo",
        "Configuración de límites de riesgo a medida",
        "Soporte prioritario por Telegram"
      ],
      cta: "Consultar Pro Desk",
      highlighted: true
    },
    {
      name: "Custom",
      tagline: "Código fuente / a medida",
      price: "A medida",
      period: "",
      note: "Presupuesto personalizado por Telegram",
      features: [
        "Desarrollo de una estrategia propia",
        "Opción de acceso al código fuente",
        "Integración con tu exchange o bróker",
        "Acompañamiento en el despliegue"
      ],
      cta: "Hablar de un proyecto",
      highlighted: false
    }
  ]
};

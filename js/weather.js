/* Wedding-day weather: forecasts from Open-Meteo, historical September
   climate normals from AEMET (Girona Airport, 1981–2010). */
function renderWeddingWeather(container, lang, wedding, venue) {
  "use strict";
  const translations = {
    en: {
      locale: "en-GB", climate: "Typical September temperatures", forecast: "Wedding-day forecast",
      low: "Low", high: "High", typicalLow: "Typical low", typicalHigh: "Typical high",
      available: date => "The forecast will be available from " + date + ". These are historical averages, not a prediction for the wedding day.",
      loading: "Checking the wedding-day forecast…",
      unavailable: "The live forecast is temporarily unavailable. Showing historical September averages; please check back soon.",
      past: "The wedding date has passed. These are historical September averages, not recorded weather for that day.",
      checked: date => "Forecast checked " + date + " (Girona time). Refreshes every 30 minutes while this section is open. Forecasts may change.",
      rain: n => "Peak hourly chance of precipitation: " + n + "%",
      climateSource: "AEMET · Girona Airport, 1981–2010 (rounded)",
      forecastSource: "Open-Meteo (rounded)", conditions: ["Clear skies", "Mostly clear", "Partly cloudy", "Overcast", "Fog", "Drizzle", "Freezing drizzle", "Rain", "Freezing rain", "Snow", "Rain showers", "Snow showers", "Thunderstorms"],
    },
    fr: {
      locale: "fr-FR", climate: "Températures habituelles en septembre", forecast: "Prévisions pour le jour du mariage",
      low: "Minimale", high: "Maximale", typicalLow: "Min. habituelle", typicalHigh: "Max. habituelle",
      available: date => "Les prévisions seront disponibles à partir du " + date + ". Il s’agit de moyennes historiques, pas d’une prévision pour le jour du mariage.",
      loading: "Consultation des prévisions pour le jour du mariage…",
      unavailable: "Les prévisions sont temporairement indisponibles. Voici les moyennes historiques de septembre ; revenez consulter la page prochainement.",
      past: "La date du mariage est passée. Il s’agit des moyennes historiques de septembre, et non de la météo observée ce jour-là.",
      checked: date => "Prévisions consultées le " + date + " (heure de Girona). Actualisation toutes les 30 minutes si cette rubrique reste ouverte. Les prévisions peuvent évoluer.",
      rain: n => "Probabilité horaire maximale de précipitations : " + n + " %",
      climateSource: "AEMET · Aéroport de Girona, 1981–2010 (arrondi)",
      forecastSource: "Open-Meteo (arrondi)", conditions: ["Ciel dégagé", "Plutôt dégagé", "Partiellement nuageux", "Couvert", "Brouillard", "Bruine", "Bruine verglaçante", "Pluie", "Pluie verglaçante", "Neige", "Averses de pluie", "Averses de neige", "Orages"],
    },
    es: {
      locale: "es-ES", climate: "Temperaturas habituales en septiembre", forecast: "Previsión para el día de la boda",
      low: "Mínima", high: "Máxima", typicalLow: "Mín. habitual", typicalHigh: "Máx. habitual",
      available: date => "La previsión estará disponible a partir del " + date + ". Son medias históricas, no una previsión para el día de la boda.",
      loading: "Consultando la previsión para el día de la boda…",
      unavailable: "La previsión no está disponible temporalmente. Se muestran las medias históricas de septiembre; vuelve a consultar la página más adelante.",
      past: "La fecha de la boda ya ha pasado. Son medias históricas de septiembre, no datos meteorológicos observados ese día.",
      checked: date => "Previsión consultada el " + date + " (hora de Girona). Se actualiza cada 30 minutos mientras esta sección esté abierta. La previsión puede cambiar.",
      rain: n => "Probabilidad horaria máxima de precipitación: " + n + " %",
      climateSource: "AEMET · Aeropuerto de Girona, 1981–2010 (redondeado)",
      forecastSource: "Open-Meteo (redondeado)", conditions: ["Cielo despejado", "Mayormente despejado", "Parcialmente nuboso", "Cubierto", "Niebla", "Llovizna", "Llovizna engelante", "Lluvia", "Lluvia engelante", "Nieve", "Chubascos de lluvia", "Chubascos de nieve", "Tormentas"],
    },
  };
  const labels = translations[lang] || translations.en;
  const dayMs = 86400000;
  const weddingMs = Date.UTC(wedding.getFullYear(), wedding.getMonth(), wedding.getDate());
  const weddingId = new Date(weddingMs).toISOString().slice(0, 10);
  const timezone = venue.timezone || "Europe/Madrid";
  const locale = labels.locale || "en-GB";
  const calendar = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const weddingDate = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(weddingMs));
  const launchDate = calendar.format(new Date(weddingMs - 15 * dayMs));
  const clock = new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: timezone });
  const make = (tag, cls, value) => {
    const el = document.createElement(tag); el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  const link = (label, href) => {
    const a = make("a", "", label); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a;
  };
  const card = make("section", "faq-weather");
  const date = make("h4", "faq-weather-date", "Mas Batlle · " + weddingDate);
  const title = make("strong", "faq-weather-title");
  const stats = make("div", "faq-weather-stats");
  const stat = () => {
    const box = make("div", "faq-weather-stat"), label = make("span", "faq-weather-stat-label"), value = make("strong", "faq-weather-stat-value");
    box.append(label, value); stats.append(box); return { label, value };
  };
  const low = stat(), high = stat();
  const condition = make("p", "faq-weather-condition");
  const status = make("p", "faq-weather-status"); status.setAttribute("aria-live", "polite");
  const source = make("p", "faq-weather-source");
  card.append(date, title, stats, condition, status, source); container.append(card);
  let stopped = false, inFlight = null;
  function showTemperature(min, max, minLabel, maxLabel) {
    const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
    low.label.textContent = minLabel; low.value.textContent = number.format(min) + "°C";
    high.label.textContent = maxLabel; high.value.textContent = number.format(max) + "°C";
  }
  function showClimate(message) {
    title.textContent = labels.climate;
    showTemperature(14.1, 26.1, labels.typicalLow, labels.typicalHigh);
    condition.hidden = true; status.textContent = message;
    source.replaceChildren(link(labels.climateSource, "https://www.aemet.es/en/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=cat&l=0367&p=17"));
  }
  function conditionName(code) {
    const codes = [[0], [1], [2], [3], [45, 48], [51, 53, 55], [56, 57], [61, 63, 65], [66, 67], [71, 73, 75, 77], [80, 81, 82], [85, 86], [95, 96, 99]];
    return labels.conditions[codes.findIndex(group => group.includes(code))] || "";
  }
  function remainingDays() {
    const dateParts = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: timezone }).formatToParts(new Date());
    const parts = Object.fromEntries(dateParts.map(p => [p.type, p.value]));
    return Math.round((weddingMs - Date.UTC(+parts.year, +parts.month - 1, +parts.day)) / dayMs);
  }
  async function refresh() {
    if (stopped || inFlight) return;
    const remaining = remainingDays();
    if (remaining > 15) { showClimate(labels.available(launchDate)); return; }
    if (remaining < 0) { showClimate(labels.past); return; }
    if (!title.textContent) showClimate(labels.loading);
    const controller = new AbortController(); inFlight = controller;
    const cutoff = setTimeout(() => controller.abort(), 12000);
    try {
      const url = new URL("https://api.open-meteo.com/v1/forecast");
      url.search = new URLSearchParams({
        latitude: venue.latitude, longitude: venue.longitude, timezone,
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
        temperature_unit: "celsius", forecast_days: String(remaining + 1),
      }).toString();
      const response = await fetch(url.toString(), { signal: controller.signal, cache: "no-store" });
      if (!response.ok) throw new Error("Weather API unavailable");
      const data = await response.json();
      const daily = data.daily;
      const i = Array.isArray(daily?.time) ? daily.time.indexOf(weddingId) : -1;
      const min = daily?.temperature_2m_min?.[i], max = daily?.temperature_2m_max?.[i];
      if (i < 0 || !Number.isFinite(min) || !Number.isFinite(max)) throw new Error("Wedding date not in forecast");
      if (stopped) return;
      title.textContent = labels.forecast;
      showTemperature(min, max, labels.low, labels.high);
      const rain = daily.precipitation_probability_max?.[i];
      const code = daily.weather_code?.[i];
      condition.textContent = [conditionName(code), Number.isFinite(rain) ? labels.rain(Math.round(rain)) : ""].filter(Boolean).join(" · ");
      condition.hidden = !condition.textContent;
      status.textContent = labels.checked(clock.format(new Date()));
      source.replaceChildren(link(labels.forecastSource, "https://open-meteo.com/"), " · ", link("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"));
    } catch (error) {
      if (!stopped) showClimate(labels.unavailable);
    } finally {
      clearTimeout(cutoff); inFlight = null;
    }
  }
  const onVisible = () => { if (!document.hidden) refresh(); };
  refresh();
  const timer = setInterval(onVisible, 30 * 60 * 1000);
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    stopped = true;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onVisible);
    if (inFlight) inFlight.abort();
  };
}

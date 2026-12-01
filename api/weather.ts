/**
 * Copyright 2026 Scarlet (NASA Space Apps Challenge)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

export const maxDuration = 20;

interface DistrictCoord {
  lat: number;
  lon: number;
}

const DISTRICT_COORDINATES: Record<string, DistrictCoord> = {
  bagerhat: { lat: 22.6516, lon: 89.7859 },
  bandarban: { lat: 22.1953, lon: 92.2184 },
  barguna: { lat: 22.1592, lon: 90.1266 },
  barishal: { lat: 22.701, lon: 90.3535 },
  barisal: { lat: 22.701, lon: 90.3535 },
  bhola: { lat: 22.6859, lon: 90.6482 },
  bogura: { lat: 24.8465, lon: 89.3773 },
  bogra: { lat: 24.8465, lon: 89.3773 },
  brahmanbaria: { lat: 23.9571, lon: 91.1119 },
  chandpur: { lat: 23.2333, lon: 90.6713 },
  chapainawabganj: { lat: 24.5965, lon: 88.2775 },
  chattogram: { lat: 22.3569, lon: 91.7832 },
  chittagong: { lat: 22.3569, lon: 91.7832 },
  chuadanga: { lat: 23.6402, lon: 88.8418 },
  "cox's bazar": { lat: 21.4272, lon: 92.0058 },
  'coxs bazar': { lat: 21.4272, lon: 92.0058 },
  coxsbazar: { lat: 21.4272, lon: 92.0058 },
  cumilla: { lat: 23.4607, lon: 91.1809 },
  comilla: { lat: 23.4607, lon: 91.1809 },
  dhaka: { lat: 23.8103, lon: 90.4125 },
  dinajpur: { lat: 25.6217, lon: 88.6355 },
  faridpur: { lat: 23.6071, lon: 89.8429 },
  feni: { lat: 23.0159, lon: 91.3976 },
  gaibandha: { lat: 25.3288, lon: 89.5281 },
  gazipur: { lat: 24.0023, lon: 90.4264 },
  gopalganj: { lat: 23.0051, lon: 89.8266 },
  habiganj: { lat: 24.3749, lon: 91.4155 },
  jamalpur: { lat: 24.9375, lon: 89.9378 },
  jashore: { lat: 23.1664, lon: 89.2081 },
  jessore: { lat: 23.1664, lon: 89.2081 },
  jhalokathi: { lat: 22.6406, lon: 90.1987 },
  jhalokati: { lat: 22.6406, lon: 90.1987 },
  jhenaidah: { lat: 23.5448, lon: 89.1539 },
  joypurhat: { lat: 25.0968, lon: 89.0227 },
  khagrachhari: { lat: 23.1193, lon: 91.9847 },
  khulna: { lat: 22.8456, lon: 89.5403 },
  kishoreganj: { lat: 24.4449, lon: 90.7766 },
  kurigram: { lat: 25.8054, lon: 89.6362 },
  kushtia: { lat: 23.9013, lon: 89.1205 },
  lakshmipur: { lat: 22.9425, lon: 90.8412 },
  lalmonirhat: { lat: 25.9923, lon: 89.2847 },
  madaripur: { lat: 23.1641, lon: 90.1897 },
  magura: { lat: 23.4873, lon: 89.4199 },
  manikganj: { lat: 23.8617, lon: 90.0003 },
  meherpur: { lat: 23.7622, lon: 88.6318 },
  moulvibazar: { lat: 24.4829, lon: 91.7774 },
  munshiganj: { lat: 23.5422, lon: 90.5305 },
  mymensingh: { lat: 24.7471, lon: 90.4203 },
  naogaon: { lat: 24.7936, lon: 88.9318 },
  narail: { lat: 23.1725, lon: 89.5127 },
  narayanganj: { lat: 23.6238, lon: 90.5 },
  narsingdi: { lat: 23.9322, lon: 90.7154 },
  natore: { lat: 24.4206, lon: 89.0003 },
  netrokona: { lat: 24.8709, lon: 90.7279 },
  nilphamari: { lat: 25.9318, lon: 88.856 },
  noakhali: { lat: 22.8696, lon: 91.0994 },
  pabna: { lat: 24.0064, lon: 89.2372 },
  panchagarh: { lat: 26.3411, lon: 88.5542 },
  patuakhali: { lat: 22.3596, lon: 90.3299 },
  pirojpur: { lat: 22.5841, lon: 89.972 },
  rajbari: { lat: 23.7574, lon: 89.6445 },
  rajshahi: { lat: 24.3745, lon: 88.6042 },
  rangamati: { lat: 22.7324, lon: 92.2985 },
  rangpur: { lat: 25.7439, lon: 89.2752 },
  satkhira: { lat: 22.7185, lon: 89.0705 },
  shariatpur: { lat: 23.2423, lon: 90.4348 },
  sherpur: { lat: 25.0205, lon: 90.0153 },
  sirajganj: { lat: 24.4534, lon: 89.7007 },
  sunamganj: { lat: 25.0658, lon: 91.395 },
  sylhet: { lat: 24.8949, lon: 91.8687 },
  tangail: { lat: 24.2513, lon: 89.9167 },
  thakurgaon: { lat: 26.0337, lon: 88.4617 },
};

const CANONICAL_DISTRICT_MAP: Record<string, string> = {
  jessore: 'Jashore',
  comilla: 'Cumilla',
  chittagong: 'Chattogram',
  bogra: 'Bogura',
  barisal: 'Barishal',
  coxsbazar: "Cox's Bazar",
  "cox's bazar": "Cox's Bazar",
  'coxs bazar': "Cox's Bazar",
  jhalokati: 'Jhalokathi',
};

const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;
const weatherCache = new Map<string, { expiresAt: number; payload: any }>();

function resolveDistrictAndCoord(rawDistrict: string = 'Dhaka') {
  const cleaned = (rawDistrict || 'Dhaka').trim();
  const key = cleaned.toLowerCase();
  const canonical = CANONICAL_DISTRICT_MAP[key] || cleaned;
  const coord =
    DISTRICT_COORDINATES[key] ||
    DISTRICT_COORDINATES[canonical.toLowerCase()] ||
    DISTRICT_COORDINATES.dhaka;
  return { district: canonical, coord };
}

function getDhakaParts(utcMs: number) {
  const d = new Date(utcMs + DHAKA_OFFSET_MS);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return {
    dateKey: `${year}-${month}-${day}`,
    dayOfWeekIdx: d.getUTCDay(),
    hour: d.getUTCHours(),
  };
}

function classifyMetSymbol(symbolCode: string = '', cloudPct: number = 25, precipMm: number = 0) {
  const s = symbolCode.toLowerCase();
  if (s.includes('thunder') || s.includes('heavyrain')) {
    return {
      conditionEn: 'Heavy Rain / Storm',
      conditionBn: 'ভারী বৃষ্টি ও ঝড়ো হাওয়া',
      iconSrc: '/images/weather/rain.jpg',
      rainChance: 85,
    };
  }
  if (s.includes('rain') || s.includes('sleet') || precipMm >= 1.0) {
    const isLight = s.includes('light') || precipMm < 2.5;
    return {
      conditionEn: isLight ? 'Light Rain' : 'Rain Showers',
      conditionBn: isLight ? 'হালকা বৃষ্টি' : 'বৃষ্টিপাত',
      iconSrc: '/images/weather/rain.jpg',
      rainChance: isLight ? 55 : 75,
    };
  }
  if (s.includes('fog')) {
    return {
      conditionEn: 'Misty / Foggy',
      conditionBn: 'কুয়াশাচ্ছন্ন',
      iconSrc: '/images/weather/partly_cloudy.jpg',
      rainChance: 15,
    };
  }
  if (s.includes('cloudy') && !s.includes('partly')) {
    return {
      conditionEn: 'Cloudy Sky',
      conditionBn: 'মেঘলা আকাশ',
      iconSrc: '/images/weather/partly_cloudy.jpg',
      rainChance: 25,
    };
  }
  if (s.includes('partlycloudy') || cloudPct >= 30) {
    return {
      conditionEn: 'Partly Cloudy',
      conditionBn: 'আংশিক মেঘলা',
      iconSrc: '/images/weather/partly_cloudy.jpg',
      rainChance: Math.min(25, Math.max(10, Math.round(cloudPct * 0.25))),
    };
  }
  if (s.includes('fair') || cloudPct >= 12) {
    return {
      conditionEn: 'Mostly Clear',
      conditionBn: 'প্রায় পরিষ্কার আকাশ',
      iconSrc: '/images/weather/sunny.jpg?v=2',
      rainChance: 5,
    };
  }
  return {
    conditionEn: 'Clear Sky',
    conditionBn: 'পরিষ্কার আকাশ',
    iconSrc: '/images/weather/sunny.jpg?v=2',
    rainChance: 2,
  };
}

function classifyWmoCode(code: number, precipProb: number = 0) {
  if (code >= 95) {
    return { conditionEn: 'Thunderstorm', conditionBn: 'বজ্রবৃষ্টি ও ঝড়ো হাওয়া', iconSrc: '/images/weather/rain.jpg' };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || precipProb >= 50) {
    return {
      conditionEn: code === 51 || code === 61 || code === 80 ? 'Light Rain' : 'Rain Showers',
      conditionBn: code === 51 || code === 61 || code === 80 ? 'হালকা বৃষ্টি' : 'বৃষ্টিপাত',
      iconSrc: '/images/weather/rain.jpg',
    };
  }
  if (code === 45 || code === 48) {
    return { conditionEn: 'Misty / Foggy', conditionBn: 'কুয়াশাচ্ছন্ন', iconSrc: '/images/weather/partly_cloudy.jpg' };
  }
  if (code === 3) {
    return { conditionEn: 'Overcast', conditionBn: 'মেঘলা আকাশ', iconSrc: '/images/weather/partly_cloudy.jpg' };
  }
  if (code === 2) {
    return { conditionEn: 'Partly Cloudy', conditionBn: 'আংশিক মেঘলা', iconSrc: '/images/weather/partly_cloudy.jpg' };
  }
  if (code === 1) {
    return { conditionEn: 'Mostly Clear', conditionBn: 'প্রায় পরিষ্কার আকাশ', iconSrc: '/images/weather/sunny.jpg?v=2' };
  }
  return { conditionEn: 'Clear Sky', conditionBn: 'পরিষ্কার রৌদ্রোজ্জ্বল', iconSrc: '/images/weather/sunny.jpg?v=2' };
}

async function fetchJson(url: string, timeoutMs: number, headers: Record<string, string> = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json', ...headers }, signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFromMetNorway(district: string, coord: DistrictCoord) {
  const url = `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${coord.lat.toFixed(4)}&lon=${coord.lon.toFixed(4)}`;
  const json = await fetchJson(url, 4500, { 'User-Agent': 'SmartAeroField/1.0 https://smart-aero-field.vercel.app' });
  const ts = Array.isArray(json?.properties?.timeseries) ? json.properties.timeseries : [];
  if (ts.length === 0) return null;

  const nowMs = Date.now();
  let currentEntry = ts[0];
  let minDiff = Infinity;
  for (const entry of ts.slice(0, 8)) {
    const diff = Math.abs(Date.parse(entry.time) - nowMs);
    if (diff < minDiff) {
      minDiff = diff;
      currentEntry = entry;
    }
  }

  const inst = currentEntry?.data?.instant?.details || {};
  const next1 = currentEntry?.data?.next_1_hours;
  const next6 = currentEntry?.data?.next_6_hours;
  const next12 = currentEntry?.data?.next_12_hours;
  const curSymbol = next1?.summary?.symbol_code || next6?.summary?.symbol_code || next12?.summary?.symbol_code || '';
  const curPrecip =
    typeof next1?.details?.precipitation_amount === 'number'
      ? next1.details.precipitation_amount
      : typeof next6?.details?.precipitation_amount === 'number'
      ? next6.details.precipitation_amount / 6
      : 0;
  const curCloud = typeof inst.cloud_area_fraction === 'number' ? inst.cloud_area_fraction : 15;
  const curClass = classifyMetSymbol(curSymbol, curCloud, curPrecip);

  const todayKey = getDhakaParts(nowMs).dateKey;
  const buckets = new Map<string, any>();

  for (const entry of ts) {
    const tMs = Date.parse(entry.time);
    if (!Number.isFinite(tMs)) continue;
    const { dateKey, dayOfWeekIdx, hour } = getDhakaParts(tMs);
    if (dateKey < todayKey) continue;

    let b = buckets.get(dateKey);
    if (!b) {
      if (buckets.size >= 7) continue;
      b = {
        date: dateKey,
        dayOfWeekIdx,
        temps: [],
        humidities: [],
        windsMs: [],
        clouds: [],
        hourlyRainMm: 0,
        sixHourRainMm: 0,
        hasHourly: false,
        daytimeSymbols: [],
        allSymbols: [],
      };
      buckets.set(dateKey, b);
    }

    const d = entry?.data?.instant?.details || {};
    if (typeof d.air_temperature === 'number') b.temps.push(d.air_temperature);
    if (typeof d.relative_humidity === 'number') b.humidities.push(d.relative_humidity);
    if (typeof d.wind_speed === 'number') b.windsMs.push(d.wind_speed);
    if (typeof d.cloud_area_fraction === 'number') b.clouds.push(d.cloud_area_fraction);

    const n1 = entry?.data?.next_1_hours;
    const n6 = entry?.data?.next_6_hours;
    const n12 = entry?.data?.next_12_hours;
    const sym = n6?.summary?.symbol_code || n1?.summary?.symbol_code || n12?.summary?.symbol_code || '';
    if (sym) {
      b.allSymbols.push(sym);
      if (hour >= 8 && hour <= 18) b.daytimeSymbols.push(sym);
    }
    if (typeof n1?.details?.precipitation_amount === 'number') {
      b.hasHourly = true;
      b.hourlyRainMm += n1.details.precipitation_amount;
    } else if (typeof n6?.details?.precipitation_amount === 'number') {
      b.sixHourRainMm += n6.details.precipitation_amount;
    }
  }

  const curTempExact = Math.round((Number(inst.air_temperature) || 26) * 10) / 10;
  const curTemp = Math.round(curTempExact);

  const forecast7d = Array.from(buckets.values())
    .slice(0, 7)
    .map((b, idx) => {
      const tempMax = b.temps.length > 0 ? Math.round(Math.max(...b.temps)) : curTemp;
      const tempMin = b.temps.length > 0 ? Math.round(Math.min(...b.temps)) : curTemp;
      const rainMm = Math.round((b.hasHourly ? b.hourlyRainMm : b.sixHourRainMm) * 10) / 10;
      const avgCloud = b.clouds.length > 0 ? b.clouds.reduce((s: number, c: number) => s + c, 0) / b.clouds.length : 20;
      const avgHum =
        b.humidities.length > 0 ? Math.round(b.humidities.reduce((s: number, h: number) => s + h, 0) / b.humidities.length) : 65;
      const avgWind =
        b.windsMs.length > 0 ? Math.round((b.windsMs.reduce((s: number, w: number) => s + w, 0) / b.windsMs.length) * 3.6) : 8;
      const symPool: string[] = b.daytimeSymbols.length > 0 ? b.daytimeSymbols : b.allSymbols;
      const rainSym = rainMm >= 1.0 ? symPool.find((s) => s.includes('rain') || s.includes('thunder')) : undefined;
      const chosenSym = rainSym || symPool[Math.floor(symPool.length / 2)] || symPool[0] || '';
      const cls = classifyMetSymbol(chosenSym, avgCloud, rainMm);
      return {
        date: b.date,
        dayOfWeekIdx: b.dayOfWeekIdx,
        tempMax,
        tempMin,
        temp: idx === 0 ? curTemp : tempMax,
        rainChance: cls.rainChance,
        rainMm,
        windSpeed: avgWind,
        humidity: avgHum,
        conditionEn: cls.conditionEn,
        conditionBn: cls.conditionBn,
        iconSrc: cls.iconSrc,
      };
    });

  return {
    success: true,
    source: 'met_norway_live',
    provider: 'MET Norway Locationforecast 2.0 (ECMWF)',
    district,
    coordinates: coord,
    observedAt: currentEntry?.time || new Date().toISOString(),
    current: {
      temp: curTemp,
      tempExact: curTempExact,
      humidity: Math.round(Number(inst.relative_humidity) || 65),
      windSpeed: Math.round((Number(inst.wind_speed) || 0) * 3.6),
      rainChance: curClass.rainChance,
      cloudCover: Math.round(curCloud),
      conditionEn: curClass.conditionEn,
      conditionBn: curClass.conditionBn,
      iconSrc: curClass.iconSrc,
    },
    forecast7d,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchFromOpenMeteo(district: string, coord: DistrictCoord) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${coord.lat}&longitude=${coord.lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max` +
    `&timezone=Asia%2FDhaka&forecast_days=7`;
  const json = await fetchJson(url, 3800);
  const cur = json?.current;
  const daily = json?.daily;
  if (!cur || !Array.isArray(daily?.time)) return null;

  const curProb = Array.isArray(daily.precipitation_probability_max) ? daily.precipitation_probability_max[0] ?? 10 : 10;
  const curCls = classifyWmoCode(Number(cur.weather_code ?? 0), cur.precipitation > 0 ? 75 : curProb);
  const curTempExact = Math.round(Number(cur.temperature_2m) * 10) / 10;
  const curTemp = Math.round(curTempExact);

  const forecast7d = daily.time.slice(0, 7).map((dateStr: string, i: number) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dayOfWeekIdx = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const maxT = Math.round(Number(daily.temperature_2m_max?.[i] ?? curTemp));
    const minT = Math.round(Number(daily.temperature_2m_min?.[i] ?? curTemp));
    const rainProb = Math.round(Number(daily.precipitation_probability_max?.[i] ?? 10));
    const rainMm = Math.round(Number(daily.precipitation_sum?.[i] ?? 0) * 10) / 10;
    const windMax = Math.round(Number(daily.wind_speed_10m_max?.[i] ?? cur.wind_speed_10m ?? 8));
    const cls = classifyWmoCode(Number(daily.weather_code?.[i] ?? 0), rainProb);
    return {
      date: dateStr,
      dayOfWeekIdx,
      tempMax: maxT,
      tempMin: minT,
      temp: i === 0 ? curTemp : maxT,
      rainChance: rainProb,
      rainMm,
      windSpeed: windMax,
      humidity: Math.round(Number(cur.relative_humidity_2m) || 65),
      conditionEn: cls.conditionEn,
      conditionBn: cls.conditionBn,
      iconSrc: cls.iconSrc,
    };
  });

  return {
    success: true,
    source: 'open_meteo_live',
    provider: 'Open-Meteo Live Weather API',
    district,
    coordinates: coord,
    observedAt: cur.time || new Date().toISOString(),
    current: {
      temp: curTemp,
      tempExact: curTempExact,
      feelsLike: typeof cur.apparent_temperature === 'number' ? Math.round(cur.apparent_temperature) : undefined,
      humidity: Math.round(Number(cur.relative_humidity_2m) || 65),
      windSpeed: Math.round(Number(cur.wind_speed_10m) || 8),
      rainChance: Math.round(Number(cur.precipitation > 0 ? Math.max(70, curProb) : curProb)),
      cloudCover: Math.round(Number(cur.cloud_cover) || 15),
      conditionEn: curCls.conditionEn,
      conditionBn: curCls.conditionBn,
      iconSrc: curCls.iconSrc,
    },
    forecast7d,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchFromNasaPower(district: string, coord: DistrictCoord) {
  const now = new Date();
  const start = new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000);
  const fmt = (d: Date) =>
    `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
  const url =
    `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M,T2M_MAX,T2M_MIN,RH2M,WS10M,PRECTOTCORR` +
    `&community=AG&longitude=${coord.lon}&latitude=${coord.lat}&start=${fmt(start)}&end=${fmt(now)}&format=JSON`;
  const json = await fetchJson(url, 4000);
  const params = json?.properties?.parameter;
  if (!params?.T2M) return null;

  const keys = Object.keys(params.T2M).sort().reverse();
  const latestKey = keys.find((k) => typeof params.T2M[k] === 'number' && params.T2M[k] > -20);
  if (!latestKey) return null;

  const t2m = Math.round(Number(params.T2M[latestKey]) * 10) / 10;
  const hum = Math.round(Number(params.RH2M?.[latestKey]) || 68);
  const windKmh = Math.round((Number(params.WS10M?.[latestKey]) || 2) * 3.6);
  const rainMm = Math.max(0, Number(params.PRECTOTCORR?.[latestKey]) || 0);
  const isRain = rainMm >= 2;
  const tempRound = Math.round(t2m);

  const forecast7d = Array.from({ length: 7 }, (_, i) => {
    const { dateKey, dayOfWeekIdx } = getDhakaParts(Date.now() + i * 86400000);
    return {
      date: dateKey,
      dayOfWeekIdx,
      tempMax: Math.round(Number(params.T2M_MAX?.[latestKey]) || tempRound + 2),
      tempMin: Math.round(Number(params.T2M_MIN?.[latestKey]) || tempRound - 4),
      temp: tempRound,
      rainChance: isRain ? 60 : 15,
      rainMm: Math.round(rainMm * 10) / 10,
      windSpeed: windKmh,
      humidity: hum,
      conditionEn: isRain ? 'Light Rain' : 'Clear / Mild',
      conditionBn: isRain ? 'হালকা বৃষ্টি' : 'স্বাভাবিক আবহাওয়া',
      iconSrc: isRain ? '/images/weather/rain.jpg' : '/images/weather/partly_cloudy.jpg',
    };
  });

  return {
    success: true,
    source: 'nasa_power_live',
    provider: 'NASA POWER Daily Agro-Climatology',
    district,
    coordinates: coord,
    observedAt: `${latestKey.slice(0, 4)}-${latestKey.slice(4, 6)}-${latestKey.slice(6, 8)}`,
    current: {
      temp: tempRound,
      tempExact: t2m,
      humidity: hum,
      windSpeed: windKmh,
      rainChance: isRain ? 60 : 15,
      cloudCover: isRain ? 70 : 20,
      conditionEn: isRain ? 'Light Rain' : 'Clear / Mild',
      conditionBn: isRain ? 'হালকা বৃষ্টি' : 'স্বাভাবিক আবহাওয়া',
      iconSrc: isRain ? '/images/weather/rain.jpg' : '/images/weather/partly_cloudy.jpg',
    },
    forecast7d,
    fetchedAt: new Date().toISOString(),
  };
}

export default async function handler(req: any, res: any) {
  const rawDistrict =
    (typeof req.query?.district === 'string' && req.query.district) ||
    (req.body && typeof req.body.district === 'string' && req.body.district) ||
    'Dhaka';

  const { district, coord } = resolveDistrictAndCoord(rawDistrict);
  const cacheKey = district.toLowerCase();

  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=1800');

  const cached = weatherCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return res.status(200).json(cached.payload);
  }

  let result: any = null;
  try {
    result = await fetchFromMetNorway(district, coord);
  } catch {
    result = null;
  }
  if (!result) {
    try {
      result = await fetchFromOpenMeteo(district, coord);
    } catch {
      result = null;
    }
  }
  if (!result) {
    try {
      result = await fetchFromNasaPower(district, coord);
    } catch {
      result = null;
    }
  }

  if (result) {
    weatherCache.set(cacheKey, { expiresAt: Date.now() + 15 * 60 * 1000, payload: result });
    return res.status(200).json(result);
  }

  return res.status(503).json({ success: false, error: 'Live weather feeds temporarily unavailable' });
}

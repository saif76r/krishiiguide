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

import { useEffect, useState } from 'react';
import { resolveDistrictAndCoord } from '../services/modisService';
import { getDistrictWeather } from '../data/weatherData';

export interface DailyForecastItem {
  date: string;
  dayOfWeekIdx: number;
  tempMax: number;
  tempMin: number;
  temp: number;
  rainChance: number;
  rainMm: number;
  windSpeed: number;
  humidity: number;
  conditionEn: string;
  conditionBn: string;
  iconSrc: string;
}

export interface LiveWeatherPayload {
  success: boolean;
  source: 'met_norway_live' | 'open_meteo_live' | 'nasa_power_live';
  provider: string;
  district: string;
  coordinates: { lat: number; lon: number };
  observedAt: string;
  current: {
    temp: number;
    tempExact: number;
    feelsLike?: number;
    humidity: number;
    windSpeed: number;
    rainChance: number;
    cloudCover: number;
    conditionEn: string;
    conditionBn: string;
    iconSrc: string;
  };
  forecast7d: DailyForecastItem[];
  fetchedAt: string;
}

const CLIENT_CACHE_TTL_MS = 20 * 60 * 1000;
const memoryCache = new Map<string, { expiresAt: number; payload: LiveWeatherPayload }>();
const inflightRequests = new Map<string, Promise<LiveWeatherPayload | null>>();

function storageKey(district: string) {
  return `krishi_live_weather_v1_${district.toLowerCase().trim()}`;
}

export function getCachedLiveWeather(districtName: string): LiveWeatherPayload | null {
  const { district } = resolveDistrictAndCoord(districtName);
  const key = district.toLowerCase();

  const mem = memoryCache.get(key);
  if (mem && mem.expiresAt > Date.now()) {
    return mem.payload;
  }

  try {
    const raw = localStorage.getItem(storageKey(district));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.expiresAt > Date.now() && parsed?.payload?.current) {
        memoryCache.set(key, parsed);
        return parsed.payload as LiveWeatherPayload;
      }
    }
  } catch {
    // ignore storage errors
  }

  return null;
}

function saveLiveWeatherCache(district: string, payload: LiveWeatherPayload) {
  const entry = { expiresAt: Date.now() + CLIENT_CACHE_TTL_MS, payload };
  memoryCache.set(district.toLowerCase(), entry);
  try {
    localStorage.setItem(storageKey(district), JSON.stringify(entry));
  } catch {
    // ignore storage quota errors
  }
}

function classifyWmoDirect(code: number, precipProb: number = 0) {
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

async function fetchOpenMeteoBrowserDirect(district: string, coord: { lat: number; lon: number }, signal?: AbortSignal): Promise<LiveWeatherPayload | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort, { once: true });

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${coord.lat}&longitude=${coord.lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max` +
      `&timezone=Asia%2FDhaka&forecast_days=7`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    const json = await res.json();
    const cur = json?.current;
    const daily = json?.daily;
    if (!cur || !Array.isArray(daily?.time)) return null;

    const curProb = Array.isArray(daily.precipitation_probability_max) ? daily.precipitation_probability_max[0] ?? 10 : 10;
    const curCls = classifyWmoDirect(Number(cur.weather_code ?? 0), cur.precipitation > 0 ? 75 : curProb);
    const curTempExact = Math.round(Number(cur.temperature_2m) * 10) / 10;
    const curTemp = Math.round(curTempExact);

    const forecast7d: DailyForecastItem[] = daily.time.slice(0, 7).map((dateStr: string, i: number) => {
      const [y, m, d] = dateStr.split('-').map(Number);
      const dayOfWeekIdx = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      const maxT = Math.round(Number(daily.temperature_2m_max?.[i] ?? curTemp));
      const minT = Math.round(Number(daily.temperature_2m_min?.[i] ?? curTemp));
      const rainProb = Math.round(Number(daily.precipitation_probability_max?.[i] ?? 10));
      const rainMm = Math.round(Number(daily.precipitation_sum?.[i] ?? 0) * 10) / 10;
      const windMax = Math.round(Number(daily.wind_speed_10m_max?.[i] ?? cur.wind_speed_10m ?? 8));
      const cls = classifyWmoDirect(Number(daily.weather_code?.[i] ?? 0), rainProb);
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
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function fetchLiveWeather(districtName: string, signal?: AbortSignal): Promise<LiveWeatherPayload | null> {
  const { district, coord } = resolveDistrictAndCoord(districtName);
  const cached = getCachedLiveWeather(district);
  if (cached) return cached;

  const key = district.toLowerCase();
  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const task = (async () => {
    try {
      const res = await fetch(`/api/weather?district=${encodeURIComponent(district)}`, { signal });
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json?.current) {
          saveLiveWeatherCache(district, json);
          return json as LiveWeatherPayload;
        }
      }
    } catch {
      // Fall through to browser direct fallback
    }

    if (signal?.aborted) return null;

    const direct = await fetchOpenMeteoBrowserDirect(district, coord, signal);
    if (direct) {
      saveLiveWeatherCache(district, direct);
      return direct;
    }

    return null;
  })().finally(() => {
    inflightRequests.delete(key);
  });

  inflightRequests.set(key, task);
  return task;
}

export function useLiveWeather(districtName: string = 'Dhaka') {
  const { district } = resolveDistrictAndCoord(districtName);
  const [liveWeather, setLiveWeather] = useState<LiveWeatherPayload | null>(() => getCachedLiveWeather(district));
  const [isLoading, setIsLoading] = useState<boolean>(() => !getCachedLiveWeather(district));

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const warm = getCachedLiveWeather(district);
    if (warm) {
      setLiveWeather(warm);
      setIsLoading(false);
    } else {
      setLiveWeather(null);
      setIsLoading(true);
    }

    fetchLiveWeather(district, controller.signal)
      .then((data) => {
        if (active && data) {
          setLiveWeather(data);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [district]);

  const fallback = getDistrictWeather(district);
  const current = liveWeather?.current || {
    temp: fallback.temp,
    tempExact: fallback.temp,
    humidity: fallback.humidity,
    windSpeed: fallback.windSpeed,
    rainChance: fallback.rainChance,
    cloudCover: 25,
    conditionEn: fallback.conditionEn,
    conditionBn: fallback.conditionBn,
    iconSrc: fallback.iconSrc,
  };

  return {
    weather: current,
    liveWeather,
    isLive: Boolean(liveWeather),
    isLoading,
  };
}

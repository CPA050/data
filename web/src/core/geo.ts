// 设备定位：管理台要看「谁在哪答题」，用浏览器 GPS 上报（不申请权限也不影响刷题）
const KEY = 'oq:geo';
const FRESH_MS = 10 * 60 * 1000; // 10 分钟内的定位直接复用

export type GeoFix = { lat: number; lng: number; acc?: number; at: number };

export function readGeo(): GeoFix | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as GeoFix;
    if (!Number.isFinite(v.lat) || !Number.isFinite(v.lng)) return null;
    return v;
  } catch {
    return null;
  }
}

export function geoHeader(): string {
  const g = readGeo();
  if (!g) return '';
  return `${g.lat},${g.lng},${g.acc ?? 0}`;
}

/** 申请一次定位；用户拒绝或浏览器不支持时静默失败，返回 null */
export function requestGeo(force = false): Promise<GeoFix | null> {
  const cached = readGeo();
  if (!force && cached && Date.now() - cached.at < FRESH_MS) return Promise.resolve(cached);
  if (typeof navigator === 'undefined' || !navigator.geolocation) return Promise.resolve(null);
  return new Promise((resolve) => {
    let settled = false;
    const done = (v: GeoFix | null) => {
      if (settled) return;
      settled = true;
      resolve(v);
    };
    const timer = setTimeout(() => done(cached ?? null), 12_000);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        clearTimeout(timer);
        const fix: GeoFix = {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
          acc: Number.isFinite(pos.coords.accuracy) ? Math.round(pos.coords.accuracy) : undefined,
          at: Date.now(),
        };
        try {
          localStorage.setItem(KEY, JSON.stringify(fix));
        } catch {
          /* 隐私模式下写不进去也无所谓 */
        }
        done(fix);
      },
      () => {
        clearTimeout(timer);
        done(cached ?? null);
      },
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
    );
  });
}

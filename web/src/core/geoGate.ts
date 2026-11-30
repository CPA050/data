// 定位门禁：手机上不开定位就不让用（桌面用 IP 兜底，不拦）
import { requestGeo, readGeo } from './geo';

const GATE_ID = 'geo-gate';

export function isMobileish(): boolean {
  if (typeof navigator === 'undefined') return false;
  if (/Android|iPhone|iPad|iPod|HarmonyOS|Mobile|MicroMessenger/i.test(navigator.userAgent)) return true;
  try {
    return typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches && innerWidth < 1024;
  } catch {
    return false;
  }
}

function removeGate(): void {
  document.getElementById(GATE_ID)?.remove();
}

function mountGate(reason: string): void {
  if (document.getElementById(GATE_ID)) return;
  const host = document.createElement('div');
  host.id = GATE_ID;
  host.setAttribute('style', [
    'position:fixed', 'inset:0', 'z-index:99999',
    'background:#f3f4f6', 'display:flex', 'align-items:center', 'justify-content:center',
    'padding:24px', 'font-family:inherit',
  ].join(';'));
  host.innerHTML = `
    <div style="width:100%;max-width:380px;background:#fff;border:1px solid rgba(10,12,15,.14);padding:26px 22px">
      <div style="font-size:12px;letter-spacing:.18em;color:#0a0c0f;font-weight:700;margin-bottom:14px">需要定位权限</div>
      <div style="font-size:19px;font-weight:800;line-height:1.4;color:#0a0c0f">请允许获取位置后再使用</div>
      <p style="margin:14px 0 0;font-size:13.5px;line-height:1.75;color:#4a4f57">${reason}</p>
      <ol style="margin:12px 0 0;padding-left:18px;font-size:13px;line-height:1.8;color:#4a4f57">
        <li>点下面的「授权定位」，在弹出的框里选<b>允许</b></li>
        <li>如果没弹框：点浏览器地址栏左边的锁/盾牌图标 → 位置 → 允许 → 刷新页面</li>
        <li>iPhone 还需在「设置 → 隐私 → 定位服务」里给浏览器打开</li>
      </ol>
      <button data-act="ask" style="margin-top:20px;width:100%;height:48px;border:0;background:#0a0c0f;color:#fff;font-size:15px;font-weight:700;cursor:pointer">授权定位</button>
      <button data-act="reload" style="margin-top:10px;width:100%;height:44px;border:1px solid rgba(10,12,15,.18);background:#fff;color:#0a0c0f;font-size:14px;cursor:pointer">刷新页面</button>
      <div data-role="hint" style="margin-top:12px;font-size:12.5px;color:#b8492f;min-height:18px"></div>
    </div>`;
  document.body.append(host);

  const hint = host.querySelector<HTMLElement>('[data-role="hint"]')!;
  host.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest('[data-act]') as HTMLElement | null;
    if (!target) return;
    const act = target.dataset.act;
    if (act === 'reload') {
      location.reload();
      return;
    }
    if (act === 'ask') {
      hint.textContent = '正在获取定位…';
      void requestGeo(true).then((fix) => {
        if (fix) {
          removeGate();
          location.reload();
        } else {
          hint.textContent = '没拿到定位。请按上面第 2、3 步在浏览器里手动允许位置。';
        }
      });
    }
  });
}

/** 确保有定位；手机上拿不到就弹出必须授权的遮罩，返回 false */
export async function requireGeo(force = false): Promise<boolean> {
  if (typeof document === 'undefined') return true;
  if (!force && readGeo()) return true;
  const fix = await requestGeo(force);
  if (fix) {
    removeGate();
    return true;
  }
  if (isMobileish()) {
    mountGate('本站需要记录你在哪里答题，这是管理员的要求。没定位就看不了题库、也不能答题。');
    return false;
  }
  return true;
}

/** 后端返回 need_geo 时由 api 层调用 */
export function showGeoGate(): void {
  mountGate('服务端要求带上位置信息。请点「授权定位」，允许后就能继续。');
}

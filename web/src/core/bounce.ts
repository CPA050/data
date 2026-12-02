// 内容一屏放得下时，也给一个"弹性拖动"手感：
// 手指往下拉、往上推，内容跟手位移并回弹，但页面本身不产生真正的滚动条。
// 只接管「滚动容器已经到头 / 到底」的越界方向，内部正常滚动完全不受影响。
let installed = false;
let el: HTMLElement | null = null;

type Drag = { id: number; startY: number; startScroll: number; dy: number; active: boolean };

export function installBounce(root: HTMLElement = document.body): void {
  if (installed) return;
  installed = true;
  el = root;

  let drag: Drag | null = null;

  const target = () => (document.querySelector('.view') as HTMLElement | null) ?? el;

  function atTop(node: HTMLElement) {
    return node.scrollTop <= 0;
  }
  function atBottom(node: HTMLElement) {
    return node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
  }

  document.addEventListener(
    'touchstart',
    (ev) => {
      const node = target();
      if (!node || ev.touches.length !== 1) return;
      if ((ev.target as HTMLElement | null)?.closest('.modal-layer, .quiz, input, textarea, .opts')) return;
      drag = { id: ev.touches[0].identifier, startY: ev.touches[0].clientY, startScroll: node.scrollTop, dy: 0, active: false };
    },
    { passive: true },
  );

  document.addEventListener(
    'touchmove',
    (ev) => {
      if (!drag) return;
      const node = target();
      if (!node) return;
      const touch = [...ev.touches].find((t) => t.identifier === drag!.id);
      if (!touch) return;
      const dy = touch.clientY - drag.startY;
      drag.dy = dy;
      const pullDown = dy > 0 && atTop(node);
      const pullUp = dy < 0 && atBottom(node);
      if (!pullDown && !pullUp) {
        if (drag.active) {
          node.style.transition = 'transform 200ms cubic-bezier(.22,1,.36,1)';
          node.style.transform = '';
          drag.active = false;
        }
        return;
      }
      // 越界方向：内容跟手走，阻尼 0.42，最多 96px
      const damped = Math.max(-96, Math.min(96, dy * 0.42));
      node.style.transition = 'none';
      node.style.transform = `translateY(${damped}px)`;
      drag.active = true;
      if (ev.cancelable) ev.preventDefault();
    },
    { passive: false },
  );

  const end = () => {
    if (!drag) return;
    const node = target();
    if (drag.active && node) {
      node.style.transition = 'transform 320ms cubic-bezier(.22,1.2,.36,1)';
      node.style.transform = '';
      window.setTimeout(() => {
        if (node) node.style.transition = '';
      }, 340);
    }
    drag = null;
  };

  document.addEventListener('touchend', end, { passive: true });
  document.addEventListener('touchcancel', end, { passive: true });
}

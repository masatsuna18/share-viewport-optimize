// # 指定幅（MIN_WIDTH）以下のビューポートを固定
//------------------------------------------------

(function () {
  const MIN_WIDTH = 360;
  const DEFAULT_CONTENT = 'width=device-width,initial-scale=1';
  const FIXED_CONTENT = 'width=' + MIN_WIDTH;

  const viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) return;

  let current = viewport.getAttribute('content');

  // 端末の向きを判定する（screen.orientation未対応の古いブラウザはwindow.orientationで判定）
  function isLandscape() {
    if (screen.orientation && screen.orientation.type) {
      return screen.orientation.type.indexOf('landscape') === 0;
    }
    return Math.abs(window.orientation) === 90;
  }

  function switchViewport() {
    const width = isLandscape()
      ? Math.max(screen.width, screen.height)
      : Math.min(screen.width, screen.height);

    // 幅が0と判定される場合（バックグラウンドタブ・アプリ内ブラウザなど）は通常表示にする
    const value = width > 0 && width <= MIN_WIDTH ? FIXED_CONTENT : DEFAULT_CONTENT;

    if (value === current) return;

    viewport.setAttribute('content', value);
    current = value;
  }

  window.addEventListener('resize', switchViewport);
  window.addEventListener('orientationchange', switchViewport);
  window.addEventListener('pageshow', switchViewport);

  switchViewport();
})();

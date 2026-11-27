// # 指定幅（MIN_WIDTH）以下のビューポートを固定
//------------------------------------------------

(function () {
  const MIN_WIDTH = 360;
  const DEFAULT_CONTENT = 'width=device-width,initial-scale=1';
  const FIXED_CONTENT = 'width=' + MIN_WIDTH;

  const viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) return;

  let current = viewport.getAttribute('content');

  function switchViewport() {
    const width = window.outerWidth;

    // 幅が0と判定される場合（バックグラウンドタブ・アプリ内ブラウザなど）は通常表示にする
    const value = width > 0 && width <= MIN_WIDTH ? FIXED_CONTENT : DEFAULT_CONTENT;

    if (value === current) return;

    viewport.setAttribute('content', value);
    current = value;
  }

  window.addEventListener('resize', switchViewport);
  window.addEventListener('pageshow', switchViewport);

  switchViewport();
})();

// AeroCarbon Lite 社区家庭端 · UI 原型空壳
// 仅处理页面切换与基础交互，不包含任何真实算法逻辑。

(function () {
  const app = document.getElementById('app');
  const pages = app.querySelectorAll('.page');
  const tabbar = document.querySelector('.tabbar');

  // 主 Tab 页（底部导航）与二级页的映射
  const TAB_PAGES = ['home', 'energy', 'carbon', 'community', 'profile'];

  function showPage(id) {
    pages.forEach((p) => p.classList.toggle('active', p.id === 'page-' + id));
    // 底部导航高亮（仅对主 Tab 生效）
    tabbar.querySelectorAll('.tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.go === id);
    });
    // 滚动回顶部
    const active = document.getElementById('page-' + id);
    if (active) {
      const sc = active.querySelector('.scroll');
      if (sc) sc.scrollTop = 0;
    }
  }

  // 事件委托：所有带 data-go 的元素
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-go]');
    if (el) {
      showPage(el.dataset.go);
      return;
    }
    // 分段控件（示例切换）
    const seg = e.target.closest('.seg-b');
    if (seg) {
      seg.parentElement.querySelectorAll('.seg-b').forEach((b) => b.classList.remove('active'));
      seg.classList.add('active');
    }
  });

  // 防止真实提交 / 输入框回车触发导航
  document.querySelectorAll('input').forEach((i) => {
    i.addEventListener('keydown', (e) => e.stopPropagation());
  });

  // 初始页
  showPage('home');
})();

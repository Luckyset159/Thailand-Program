(function(){
  const pageOrder = ['home','program','general','qa','updates','family','special','travel','parking','shuttles','buses','accommodation','dining','contact'];
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const currentPage = document.body.dataset.page || 'home';

  function $(id){ return document.getElementById(id); }
  function getLang(){ return localStorage.getItem('tp_lang') || 'en'; }
  function setLang(lang){ localStorage.setItem('tp_lang', lang); render(lang); }

  function render(lang){
    const t = window.SITE_CONTENT[lang] || window.SITE_CONTENT.en;
    document.documentElement.lang = lang;

    $('brandEyebrow').textContent = t.official;
    $('siteTitle').textContent = t.siteName;
    $('siteSubtitle').textContent = t.siteSubtitle;
    $('sidebarTitle').textContent = t.menuTitle;
    $('sidebarSub').textContent = t.menuSub;
    $('footerTitle').textContent = t.footerTitle;
    $('footerLine1').textContent = t.footerLine1;
    $('footerLine2').textContent = t.footerLine2;

    const menu = $('menu');
    menu.innerHTML = pageOrder.map(key => {
      const href = key === 'home' ? 'index.html' : `${key}.html`;
      const active = key === currentPage ? 'active' : '';
      return `<a href="${href}" class="${active}">${t.nav[key]}</a>`;
    }).join('');

    if (currentPage === 'home') {
      $('heroTitle').textContent = t.hero.title;
      $('heroText').textContent = t.hero.text;
      $('sealText').innerHTML = `<div>${t.hero.seal.replace(/\n/g,'<br>')}</div>`;
      $('heroMeta').innerHTML = t.hero.meta.map(([label, value]) => `
        <div class="meta-card">
          <div class="meta-label">${label}</div>
          <div class="meta-value">${value}</div>
        </div>`).join('');
    }

    const page = t.pages[currentPage];
    if(page){
      $('pageTitle').textContent = page.title;
      $('pageIntro').textContent = page.intro;
      const contentWrap = $('pageContent');
      contentWrap.innerHTML = '';

      if(page.panels){
        const grid = document.createElement('div');
        grid.className = 'panel-grid';
        page.panels.forEach(panel => {
          const card = document.createElement('div');
          card.className = 'panel';
          let html = `<h3>${panel.title}</h3>`;
          if(panel.text) html += `<p>${panel.text}</p>`;
          if(panel.list) html += `<ul>${panel.list.map(item => `<li>${item}</li>`).join('')}</ul>`;
          card.innerHTML = html;
          grid.appendChild(card);
        });
        contentWrap.appendChild(grid);
      }

      if(page.table){
        const wrap = document.createElement('div');
        wrap.className = 'table-wrap';
        wrap.innerHTML = `
          <table>
            <thead><tr>${page.table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${page.table.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>`;
        contentWrap.appendChild(wrap);
      }

      if(page.notice){
        const notice = document.createElement('div');
        notice.className = 'notice';
        notice.innerHTML = `<h3>${page.notice.title}</h3><p>${page.notice.text}</p>`;
        contentWrap.appendChild(notice);
      }
    }

    langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  }

  langButtons.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));
  if(mobileMenuBtn){ mobileMenuBtn.addEventListener('click', () => sidebar.classList.toggle('open')); }

  render(getLang());
})();

(function () {
      const btn = document.getElementById('menu-toggle');
      const nav = document.getElementById('mobile-nav');
      const icon = btn.querySelector('.material-symbols-outlined');
      const navLinks = nav.querySelectorAll('a');

      function setMenuOpen(open) {
        nav.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
        if (icon) {
          icon.textContent = open ? 'close' : 'menu';
        }
      }

      btn.addEventListener('click', function () {
        setMenuOpen(nav.hidden);
      });

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });
    })();

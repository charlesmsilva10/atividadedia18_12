(function () {
      const btn = document.getElementById('menu-toggle');
      const btnIcon = document.getElementById('menu-toggle-icon');
      const nav = document.getElementById('mobile-nav');

      function setMenuOpen(open) {
        nav.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
        if (btnIcon) {
          btnIcon.textContent = open ? 'close' : 'menu';
        }
      }

      btn.addEventListener('click', function () {
        setMenuOpen(nav.hidden);
      });

      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !nav.hidden) {
          setMenuOpen(false);
          btn.focus();
        }
      });

      const STORAGE_KEY = 'algoritmos_historico';
      const cardsContainer = document.getElementById('history-cards');
      const clearBtn = document.getElementById('clear-history-btn');

      function safeText(value) {
        if (value === null || value === undefined) return '—';
        if (typeof value === 'number' && Number.isNaN(value)) return '—';
        const str = String(value).trim();
        return str === '' || str === 'undefined' || str === 'NaN' ? '—' : str;
      }

      function readHistorySafely() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return [];
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) return [];
          return parsed.filter(function (item) {
            return item && typeof item === 'object' && !Array.isArray(item);
          }).slice(0, 20);
        } catch (e) {
          return [];
        }
      }

      function renderEmptyState() {
        cardsContainer.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg text-center flex flex-col items-center gap-gutter-xs';

        const icon = document.createElement('span');
        icon.className = 'material-symbols-outlined text-light-on-surface-variant';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = 'history';

        const title = document.createElement('p');
        title.className = 'font-body text-body-md text-light-on-surface';
        title.textContent = 'Nenhuma execução registrada no momento.';

        const subtitle = document.createElement('p');
        subtitle.className = 'font-body text-body-sm text-light-on-surface-variant';
        subtitle.textContent = 'Execute um algoritmo nos laboratórios para acompanhar o histórico aqui.';

        box.appendChild(icon);
        box.appendChild(title);
        box.appendChild(subtitle);
        cardsContainer.appendChild(box);
      }

      function updateManualTests(list) {
        const cases = [
          { id: 'fib-10', algo: 'Fibonacci', entrada: 'n = 10', esperado: '55' },
          { id: 'prime-24', algo: 'Números Primos', entrada: 'n = 24', esperado: 'false' },
          { id: 'bs-97531', algo: 'Bubble Sort', entrada: '[9, 7, 5, 3, 1]', esperado: '[1, 3, 5, 7, 9]' }
        ];

        cases.forEach(function (tc) {
          const obtainedEl = document.querySelector('[data-test-obtained="' + tc.id + '"]');
          const statusEl = document.querySelector('[data-test-status="' + tc.id + '"]');
          if (!obtainedEl || !statusEl) return;

          const match = list.find(function (item) {
            return item && safeText(item.algoritmo) === tc.algo && safeText(item.entrada) === tc.entrada;
          });

          if (!match) {
            obtainedEl.textContent = '—';
            statusEl.textContent = 'A validar';
            statusEl.className = 'inline-flex items-center rounded-full bg-light-primary-tint text-light-on-primary-tint px-gutter-sm py-gutter-xs font-label text-label-sm shrink-0';
          } else {
            const obtained = safeText(match.resultado);
            obtainedEl.textContent = obtained;
            if (obtained === tc.esperado) {
              statusEl.textContent = 'Aprovado';
              statusEl.className = 'inline-flex items-center rounded-full bg-success-container text-on-success-container px-gutter-sm py-gutter-xs font-label text-label-sm shrink-0';
            } else {
              statusEl.textContent = 'Divergente';
              statusEl.className = 'inline-flex items-center rounded-full bg-light-error-container text-light-on-error-container px-gutter-sm py-gutter-xs font-label text-label-sm shrink-0';
            }
          }
        });
      }

      function renderHistory() {
        const list = readHistorySafely();
        updateManualTests(list);

        if (list.length === 0) {
          renderEmptyState();
          return;
        }

        cardsContainer.innerHTML = '';
        list.forEach(function (item) {
          const card = document.createElement('article');
          card.className = 'rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs min-w-0';

          const header = document.createElement('div');
          header.className = 'flex items-center justify-between gap-gutter-sm';

          const algo = document.createElement('span');
          algo.className = 'font-headline text-title-md text-light-on-surface';
          algo.textContent = safeText(item.algoritmo);

          const time = document.createElement('span');
          time.className = 'font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0';
          time.textContent = safeText(item.horario);

          header.appendChild(algo);
          header.appendChild(time);

          const inputRow = document.createElement('div');
          inputRow.className = 'flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-surface-container min-w-0';

          const inputLabel = document.createElement('span');
          inputLabel.className = 'font-label text-label-sm text-light-on-surface-variant';
          inputLabel.textContent = 'Entrada';

          const inputVal = document.createElement('span');
          inputVal.className = 'font-code text-code-md text-light-on-surface-variant break-words tabular-nums';
          inputVal.textContent = safeText(item.entrada);

          inputRow.appendChild(inputLabel);
          inputRow.appendChild(inputVal);

          const outRow = document.createElement('div');
          outRow.className = 'flex flex-col gap-gutter-xs min-w-0';

          const outLabel = document.createElement('span');
          outLabel.className = 'font-label text-label-sm text-light-on-surface-variant';
          outLabel.textContent = 'Resultado';

          const outVal = document.createElement('span');
          outVal.className = 'font-code text-code-md text-light-primary break-words tabular-nums';
          outVal.textContent = safeText(item.resultado);

          outRow.appendChild(outLabel);
          outRow.appendChild(outVal);

          card.appendChild(header);
          card.appendChild(inputRow);
          card.appendChild(outRow);
          cardsContainer.appendChild(card);
        });
      }

      clearBtn.addEventListener('click', function () {
        const current = readHistorySafely();
        if (current.length === 0) {
          renderEmptyState();
          return;
        }
        const confirmed = window.confirm('Deseja realmente apagar todos os registros do histórico de execuções?');
        if (!confirmed) return;
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (e) {
          // LocalStorage indisponível
        }
        renderHistory();
      });

      window.addEventListener('storage', function (e) {
        if (e.key === STORAGE_KEY) {
          renderHistory();
        }
      });

      renderHistory();
    })();

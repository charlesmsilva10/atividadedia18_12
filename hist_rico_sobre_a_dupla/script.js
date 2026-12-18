(function () {
      const STORAGE_KEY = 'algoritmos_historico';
      const tbody = document.getElementById('history-tbody');
      const clearBtn = document.getElementById('clear-history-btn');

      function renderEmptyState() {
        tbody.innerHTML = '';
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 4;
        td.className = 'px-gutter-md py-gutter-lg text-center font-body text-body-md text-light-on-surface-variant';
        td.textContent = 'Nenhuma execução registrada no momento. Execute um algoritmo nos laboratórios para acompanhar o histórico aqui.';
        tr.appendChild(td);
        tbody.appendChild(tr);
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
            return item && String(item.algoritmo) === tc.algo && String(item.entrada) === tc.entrada;
          });

          if (!match) {
            obtainedEl.textContent = '—';
            statusEl.textContent = 'A validar';
            statusEl.className = 'inline-flex items-center rounded-full bg-light-primary-tint text-light-on-primary-tint px-gutter-md py-gutter-xs font-label text-label-sm';
          } else {
            const obtained = String(match.resultado);
            obtainedEl.textContent = obtained;
            if (obtained === tc.esperado) {
              statusEl.textContent = 'Aprovado';
              statusEl.className = 'inline-flex items-center rounded-full bg-success-container text-on-success-container px-gutter-md py-gutter-xs font-label text-label-sm';
            } else {
              statusEl.textContent = 'Divergente';
              statusEl.className = 'inline-flex items-center rounded-full bg-light-error-container text-light-on-error-container px-gutter-md py-gutter-xs font-label text-label-sm';
            }
          }
        });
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

      function renderHistory() {
        const list = readHistorySafely();
        updateManualTests(list);

        if (list.length === 0) {
          renderEmptyState();
          return;
        }

        tbody.innerHTML = '';
        list.forEach(function (item) {
          const tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low transition-colors duration-state-change';

          const tdAlgo = document.createElement('td');
          tdAlgo.className = 'px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface';
          tdAlgo.textContent = item.algoritmo != null ? String(item.algoritmo) : '—';

          const tdIn = document.createElement('td');
          tdIn.className = 'px-gutter-md py-gutter-sm font-code text-code-md text-light-on-surface-variant tabular-nums';
          tdIn.textContent = item.entrada != null ? String(item.entrada) : '—';

          const tdOut = document.createElement('td');
          tdOut.className = 'px-gutter-md py-gutter-sm font-code text-code-md text-light-primary tabular-nums';
          tdOut.textContent = item.resultado != null ? String(item.resultado) : '—';

          const tdTime = document.createElement('td');
          tdTime.className = 'px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant tabular-nums';
          tdTime.textContent = item.horario != null ? String(item.horario) : '—';

          tr.appendChild(tdAlgo);
          tr.appendChild(tdIn);
          tr.appendChild(tdOut);
          tr.appendChild(tdTime);
          tbody.appendChild(tr);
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

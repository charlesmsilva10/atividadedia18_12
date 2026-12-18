(function () {
      const btn = document.getElementById('menu-toggle');
      const menuIcon = document.getElementById('menu-icon');
      const nav = document.getElementById('mobile-nav');

      function setMenuOpen(open) {
        nav.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
        if (menuIcon) {
          menuIcon.textContent = open ? 'close' : 'menu';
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
        }
      });

      const STORAGE_KEY = 'algoritmos_historico';

      function bubbleSortWithSteps(arr) {
        const lista = [...arr];
        const steps = [];
        const n = lista.length;
        let comparacoes = 0;
        let trocas = 0;
        let passadas = 0;

        for (let i = 0; i < n - 1; i++) {
          passadas++;
          let trocou = false;
          for (let j = 0; j < n - 1 - i; j++) {
            comparacoes++;
            const valA = lista[j];
            const valB = lista[j + 1];
            const houveTroca = valA > valB;
            if (houveTroca) {
              lista[j] = valB;
              lista[j + 1] = valA;
              trocou = true;
              trocas++;
            }
            steps.push({
              passada: passadas,
              iA: j,
              iB: j + 1,
              valA: valA,
              valB: valB,
              trocou: houveTroca,
              snapshot: [...lista]
            });
          }
          if (!trocou) break;
        }

        return {
          sorted: lista,
          steps: steps,
          comparacoes: comparacoes,
          trocas: trocas,
          passadas: passadas
        };
      }

      function saveHistory(entrada, resultado) {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          let list = [];
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) list = parsed;
          }
          const hora = new Date().toLocaleTimeString('pt-BR');
          list.unshift({
            algoritmo: 'Bubble Sort',
            entrada: '[' + entrada + ']',
            resultado: '[' + resultado + ']',
            horario: hora
          });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
        } catch (e) {
          // LocalStorage indisponível ou dados corrompidos
        }
      }

      const form = document.getElementById('bs-form');
      const input = document.getElementById('bs-input');
      const errorBox = document.getElementById('bs-error');
      const errorText = document.getElementById('bs-error-text');
      const resultBox = document.getElementById('bs-result-box');
      const originalValue = document.getElementById('bs-original-value');
      const resultValue = document.getElementById('bs-result-value');
      const metricsText = document.getElementById('bs-metrics-text');
      const stepsList = document.getElementById('bs-steps');
      const visualArray = document.getElementById('bs-visual-array');
      const visualStatus = document.getElementById('bs-visual-status');
      const replayBtn = document.getElementById('bs-replay-btn');

      let animTimer = null;
      let lastRunData = null;

      function setInputError(message) {
        errorText.textContent = message;
        errorBox.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.classList.remove('border-light-outline', 'focus:border-light-primary', 'focus:ring-light-primary-tint');
        input.classList.add('border-light-error', 'ring-2', 'ring-light-error-container', 'focus:border-light-error', 'focus:ring-light-error-container');
      }

      function clearInputError() {
        errorBox.hidden = true;
        input.removeAttribute('aria-invalid');
        input.classList.remove('border-light-error', 'ring-2', 'ring-light-error-container', 'focus:border-light-error', 'focus:ring-light-error-container');
        input.classList.add('border-light-outline', 'focus:border-light-primary', 'focus:ring-light-primary-tint');
      }

      function renderVisualFrame(arr, activeA, activeB, stateKind, statusMsg) {
        visualArray.innerHTML = '';
        arr.forEach(function (val, idx) {
          const chip = document.createElement('div');
          let cls = 'min-w-[40px] h-10 px-gutter-sm rounded border flex items-center justify-center font-code text-code-md tabular-nums transition-all duration-state-change ';
          if (stateKind === 'done') {
            cls += 'border-success bg-success-container text-on-success-container';
          } else if (idx === activeA || idx === activeB) {
            if (stateKind === 'swap') {
              cls += 'border-light-secondary bg-light-secondary-container text-light-on-secondary-container scale-105';
            } else {
              cls += 'border-light-primary bg-light-primary-tint text-light-on-primary-tint scale-105';
            }
          } else {
            cls += 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface';
          }
          chip.className = cls;
          chip.textContent = String(val);
          visualArray.appendChild(chip);
        });

        visualStatus.textContent = statusMsg;
        if (stateKind === 'done') {
          visualStatus.className = 'font-label text-label-sm text-on-success-container';
        } else if (stateKind === 'swap') {
          visualStatus.className = 'font-label text-label-sm text-light-secondary';
        } else {
          visualStatus.className = 'font-label text-label-sm text-light-primary';
        }
      }

      function playAnimation(data) {
        if (animTimer) {
          clearTimeout(animTimer);
          animTimer = null;
        }
        if (!data || !data.steps.length) {
          renderVisualFrame(data.sorted, -1, -1, 'done', 'Lista já ordenada!');
          return;
        }

        let stepIdx = 0;
        function nextFrame() {
          if (stepIdx < data.steps.length) {
            const st = data.steps[stepIdx];
            const msg = 'Passada ' + st.passada + ' • [' + st.iA + '] e [' + st.iB + ']: ' +
              st.valA + (st.trocou ? ' > ' : ' ≤ ') + st.valB + (st.trocou ? ' (Troca!)' : ' (Sem troca)');
            renderVisualFrame(st.snapshot, st.iA, st.iB, st.trocou ? 'swap' : 'compare', msg);
            stepIdx++;
            animTimer = setTimeout(nextFrame, 550);
          } else {
            renderVisualFrame(
              data.sorted,
              -1,
              -1,
              'done',
              'Concluído em ' + data.passadas + ' passada(s) (' + data.comparacoes + ' comparações, ' + data.trocas + ' trocas)'
            );
          }
        }

        nextFrame();
      }

      function executar(valorTexto) {
        const trimmed = String(valorTexto).trim();
        if (!trimmed) {
          setInputError('Campo vazio: digite de 2 a 10 números separados por vírgula.');
          return;
        }

        const partesBrutas = trimmed.split(',');
        const partes = partesBrutas.map(function (s) { return s.trim(); });

        if (partes.some(function (s) { return s === ''; })) {
          setInputError('Formato inválido: remova vírgulas sobrando ou elementos vazios entre vírgulas (ex.: 5,,4).');
          return;
        }

        if (partes.length < 2 || partes.length > 10) {
          setInputError('Quantidade inválida: informe entre 2 e 10 números separados por vírgula.');
          return;
        }

        if (partes.some(function (s) { return !/^-?\d+(\.\d+)?$/.test(s); })) {
          setInputError('Entrada inválida: use apenas números (inteiros ou decimais, positivos ou negativos) separados por vírgula.');
          return;
        }

        const numeros = partes.map(Number);
        if (numeros.some(function (n) { return !Number.isFinite(n); })) {
          setInputError('Entrada inválida: verifique os valores informados.');
          return;
        }

        clearInputError();

        const res = bubbleSortWithSteps(numeros);
        lastRunData = res;

        originalValue.textContent = '[' + numeros.join(', ') + ']';
        resultValue.textContent = '[' + res.sorted.join(', ') + ']';
        metricsText.textContent = res.comparacoes + ' comparações • ' + res.trocas + ' trocas';

        resultBox.classList.remove('animate-result');
        void resultBox.offsetWidth;
        resultBox.classList.add('animate-result');

        stepsList.innerHTML = '';
        res.steps.forEach(function (st) {
          const li = document.createElement('li');
          if (st.trocou) {
            li.className = 'rounded border border-light-secondary bg-light-secondary-container p-gutter-sm flex flex-col gap-gutter-xs';
            li.innerHTML =
              '<span class="font-body text-body-sm text-light-on-secondary-container" data-design-text-token="body-sm">Passada ' + st.passada + ' • [' + st.iA + '] e [' + st.iB + ']: ' + st.valA + ' &gt; ' + st.valB + ' → Troca</span>' +
              '<span class="font-code text-code-md text-light-on-secondary-container tabular-nums" data-design-text-token="code-md">[' + st.snapshot.join(', ') + ']</span>';
          } else {
            li.className = 'rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-sm flex flex-col gap-gutter-xs';
            li.innerHTML =
              '<span class="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">Passada ' + st.passada + ' • [' + st.iA + '] e [' + st.iB + ']: ' + st.valA + ' ≤ ' + st.valB + ' → Sem troca</span>' +
              '<span class="font-code text-code-md text-light-on-surface tabular-nums" data-design-text-token="code-md">[' + st.snapshot.join(', ') + ']</span>';
          }
          stepsList.appendChild(li);
        });

        const endLi = document.createElement('li');
        endLi.className = 'rounded border border-success bg-success-container p-gutter-sm flex flex-col gap-gutter-xs';
        const endMsg = res.trocas === 0
          ? 'Conclusão: nenhuma troca na Passada 1 — lista já estava ordenada!'
          : 'Conclusão: ordenação concluída em ' + res.passadas + ' passada(s)!';
        endLi.innerHTML =
          '<span class="font-label text-label-sm text-on-success-container" data-design-text-token="label-sm">' + endMsg + '</span>' +
          '<span class="font-code text-code-md text-on-success-container tabular-nums" data-design-text-token="code-md">[' + res.sorted.join(', ') + ']</span>';
        stepsList.appendChild(endLi);

        playAnimation(res);
        saveHistory(numeros.join(', '), res.sorted.join(', '));
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        executar(input.value);
      });

      document.querySelectorAll('.bs-example').forEach(function (exBtn) {
        exBtn.addEventListener('click', function () {
          input.value = exBtn.getAttribute('data-example');
          executar(input.value);
        });
      });

      if (replayBtn) {
        replayBtn.addEventListener('click', function () {
          if (!lastRunData) {
            lastRunData = bubbleSortWithSteps([5, 1, 4, 2, 8]);
          }
          playAnimation(lastRunData);
        });
      }

      const copyBtn = document.getElementById('copy-bs-code');
      const copyIcon = document.getElementById('copy-bs-icon');
      const copyLabel = document.getElementById('copy-bs-label');
      const codeBlock = document.getElementById('bs-code-block');

      if (copyBtn && codeBlock) {
        copyBtn.addEventListener('click', function () {
          const text = codeBlock.textContent || '';
          const showCopied = function () {
            if (copyIcon) copyIcon.textContent = 'check';
            if (copyLabel) copyLabel.textContent = 'Copiado!';
            setTimeout(function () {
              if (copyIcon) copyIcon.textContent = 'content_copy';
              if (copyLabel) copyLabel.textContent = 'Copiar';
            }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(showCopied).catch(showCopied);
          } else {
            showCopied();
          }
        });
      }
    })();

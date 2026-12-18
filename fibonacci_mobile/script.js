(function () {
      const btn = document.getElementById('menu-toggle');
      const nav = document.getElementById('mobile-nav');
      const menuIcon = btn ? btn.querySelector('.material-symbols-outlined') : null;
      const navLinks = nav ? nav.querySelectorAll('a') : [];

      function setMenuOpen(open) {
        if (!nav || !btn) return;
        nav.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
        if (menuIcon) {
          menuIcon.textContent = open ? 'close' : 'menu';
        }
      }

      if (btn) {
        btn.addEventListener('click', function () {
          setMenuOpen(nav.hidden);
        });
      }

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          setMenuOpen(false);
        });
      });

      const STORAGE_KEY = 'algoritmos_historico';

      function fibonacci(n) {
        if (n === 0) return 0;
        if (n === 1) return 1;
        let anterior = 0;
        let atual = 1;
        for (let i = 2; i <= n; i++) {
          const proximo = anterior + atual;
          anterior = atual;
          atual = proximo;
        }
        return atual;
      }

      function readHistory() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          return [];
        }
      }

      function saveHistory(entrada, resultado) {
        try {
          const list = readHistory();
          const hora = new Date().toLocaleTimeString('pt-BR');
          list.unshift({
            algoritmo: 'Fibonacci',
            entrada: 'n = ' + entrada,
            resultado: String(resultado),
            horario: hora
          });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
        } catch (e) {
          // LocalStorage indisponível em ambiente restrito
        }
      }

      const form = document.getElementById('fib-form');
      const input = document.getElementById('fib-input');
      const errorBox = document.getElementById('fib-error');
      const errorText = document.getElementById('fib-error-text');
      const resultBox = document.getElementById('fib-result-box');
      const resultLabel = document.getElementById('fib-result-label');
      const resultValue = document.getElementById('fib-result-value');
      const stepsList = document.getElementById('fib-steps');
      const miniHistory = document.getElementById('fib-mini-history');
      const copyBtn = document.getElementById('copy-fib-code');
      const copyLabel = document.getElementById('copy-fib-label');
      const copyIcon = copyBtn ? copyBtn.querySelector('.material-symbols-outlined') : null;
      const codeBlock = document.getElementById('fib-code-block');

      function renderMiniHistory() {
        if (!miniHistory) return;
        const fibItems = readHistory()
          .filter(function (item) {
            return item && item.algoritmo === 'Fibonacci';
          })
          .slice(0, 5);

        miniHistory.innerHTML = '';
        if (fibItems.length === 0) {
          const emptyLi = document.createElement('li');
          emptyLi.className = 'rounded bg-light-surface-container-low px-gutter-md py-gutter-sm text-center font-body text-body-sm text-light-on-surface-variant';
          emptyLi.textContent = 'Nenhuma execução de Fibonacci registrada ainda.';
          miniHistory.appendChild(emptyLi);
          return;
        }

        fibItems.forEach(function (item) {
          const li = document.createElement('li');
          li.className = 'rounded bg-light-surface-container-low px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm';
          const nVal = String(item.entrada || '').replace(/^n\s*=\s*/, '');
          li.innerHTML =
            '<span class="font-code text-code-md text-light-on-surface" data-design-text-token="code-md">fibonacci(' + nVal + ') = ' + item.resultado + '</span>' +
            '<span class="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">' + (item.horario || '') + '</span>';
          miniHistory.appendChild(li);
        });
      }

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

      function executar(val) {
        const trimmed = String(val).trim();
        if (!trimmed) {
          setInputError('Campo vazio: informe um número inteiro entre 0 e 40.');
          return;
        }
        if (!/^-?\d+$/.test(trimmed)) {
          setInputError('Entrada inválida: digite apenas números inteiros (sem letras ou decimais).');
          return;
        }
        const n = Number(trimmed);
        if (n < 0) {
          setInputError('Valor inválido: o número não pode ser negativo. Informe um inteiro entre 0 e 40.');
          return;
        }
        if (n > 40) {
          setInputError('Limite excedido: informe um número inteiro de no máximo 40.');
          return;
        }
        clearInputError();

        const res = fibonacci(n);
        if (resultLabel) {
          resultLabel.textContent = 'Resultado de fibonacci(' + n + ')';
        }
        resultValue.textContent = String(res);
        if (resultBox) {
          resultBox.classList.remove('animate-result');
          void resultBox.offsetWidth;
          resultBox.classList.add('animate-result');
        }

        stepsList.innerHTML = '';
        let a = 0;
        let b = 1;
        for (let i = 0; i <= n; i++) {
          const li = document.createElement('li');
          const isLast = i === n;
          li.className = isLast
            ? 'rounded border border-light-secondary bg-light-secondary-container p-gutter-sm flex items-center justify-between'
            : 'rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-sm flex items-center justify-between';

          let expr = '';
          let label = '';
          if (i === 0) {
            expr = 'F(0) = 0';
            label = isLast ? 'Termo final' : 'Caso base';
          } else if (i === 1) {
            expr = 'F(1) = 1';
            label = isLast ? 'Termo final' : 'Caso base';
          } else {
            const next = a + b;
            expr = 'F(' + i + ') = ' + a + ' + ' + b + ' = ' + next;
            a = b;
            b = next;
            label = isLast ? 'Termo final' : 'Passo ' + i;
          }

          const exprClass = isLast ? 'font-code text-code-md text-light-on-secondary-container' : 'font-code text-code-md text-light-on-surface';
          const labelClass = isLast ? 'font-label text-label-sm text-light-secondary' : 'font-body text-body-sm text-light-on-surface-variant';
          const labelToken = isLast ? 'label-sm' : 'body-sm';

          li.innerHTML =
            '<span class="' + exprClass + '" data-design-text-token="code-md">' + expr + '</span>' +
            '<span class="' + labelClass + '" data-design-text-token="' + labelToken + '">' + label + '</span>';
          stepsList.appendChild(li);
        }

        saveHistory(n, res);
        renderMiniHistory();
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        executar(input.value);
      });

      document.querySelectorAll('.fib-example').forEach(function (b) {
        b.addEventListener('click', function () {
          input.value = b.getAttribute('data-example');
          executar(input.value);
        });
      });

      if (copyBtn && codeBlock) {
        let copyTimer = null;
        copyBtn.addEventListener('click', function () {
          const text = codeBlock.textContent || '';
          function showCopiedFeedback() {
            if (copyIcon) copyIcon.textContent = 'check';
            if (copyLabel) copyLabel.textContent = 'Copiado!';
            copyBtn.classList.remove('border-light-outline', 'text-light-on-code-surface', 'hover:bg-light-primary');
            copyBtn.classList.add('border-success', 'bg-success-container', 'text-on-success-container');
            if (copyTimer) clearTimeout(copyTimer);
            copyTimer = setTimeout(function () {
              if (copyIcon) copyIcon.textContent = 'content_copy';
              if (copyLabel) copyLabel.textContent = 'Copiar';
              copyBtn.classList.remove('border-success', 'bg-success-container', 'text-on-success-container');
              copyBtn.classList.add('border-light-outline', 'text-light-on-code-surface', 'hover:bg-light-primary');
            }, 2000);
          }

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(showCopiedFeedback).catch(function () {
              showCopiedFeedback();
            });
          } else {
            try {
              const ta = document.createElement('textarea');
              ta.value = text;
              ta.setAttribute('readonly', '');
              ta.style.position = 'absolute';
              ta.style.left = '-9999px';
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              document.body.removeChild(ta);
            } catch (e) {
              // Ignorar falha de cópia
            }
            showCopiedFeedback();
          }
        });
      }

      renderMiniHistory();
    })();

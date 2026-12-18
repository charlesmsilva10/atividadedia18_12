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

      function ehPrimo(n) {
        if (n <= 1) return false;
        if (n === 2) return true;
        const limite = Math.floor(Math.sqrt(n));
        for (let d = 2; d <= limite; d++) {
          if (n % d === 0) return false;
        }
        return true;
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
            algoritmo: 'Números Primos',
            entrada: 'n = ' + entrada,
            resultado: String(resultado),
            horario: hora
          });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
        } catch (e) {
          // LocalStorage indisponível ou dados corrompidos
        }
      }

      const form = document.getElementById('prime-form');
      const input = document.getElementById('prime-input');
      const errorBox = document.getElementById('prime-error');
      const errorText = document.getElementById('prime-error-text');
      const resultBox = document.getElementById('prime-result-box');
      const resultLabel = document.getElementById('prime-result-label');
      const resultValue = document.getElementById('prime-result-value');
      const resultReason = document.getElementById('prime-result-reason');
      const resultBadge = document.getElementById('prime-result-badge');
      const resultBadgeIcon = resultBadge ? resultBadge.querySelector('.material-symbols-outlined') : null;
      const resultBadgeText = document.getElementById('prime-result-badge-text');
      const stepsList = document.getElementById('prime-steps');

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

      function executar(valorTexto) {
        const trimmed = String(valorTexto).trim();
        if (!trimmed) {
          setInputError('Campo vazio: informe um número inteiro não negativo entre 0 e 100000.');
          return;
        }
        if (!/^-?\d+$/.test(trimmed)) {
          setInputError('Entrada inválida: digite apenas números inteiros (sem letras ou decimais).');
          return;
        }
        const n = Number(trimmed);
        if (n < 0) {
          setInputError('Valor inválido: números negativos não são aceitos. Informe um inteiro entre 0 e 100000.');
          return;
        }
        if (n > 100000) {
          setInputError('Limite excedido: informe um número inteiro de no máximo 100000.');
          return;
        }
        clearInputError();

        const primo = ehPrimo(n);
        let divisorEncontrado = null;

        stepsList.innerHTML = '';
        if (n <= 1) {
          stepsList.innerHTML =
            '<li class="rounded border border-light-primary bg-light-primary-tint p-gutter-sm flex flex-col gap-gutter-xs">' +
            '<span class="font-code text-code-md text-light-on-primary-tint" data-design-text-token="code-md">n = ' + n + ' (menor que 2)</span>' +
            '<span class="font-body text-body-sm text-light-on-primary-tint" data-design-text-token="body-sm">Por definição, 0 e 1 não são números primos.</span>' +
            '</li>';
        } else {
          const limite = Math.floor(Math.sqrt(n));
          for (let d = 2; d <= limite; d++) {
            const quociente = Math.floor(n / d);
            const resto = n % d;
            const li = document.createElement('li');
            if (resto === 0) {
              divisorEncontrado = d;
              li.className = 'rounded border border-light-secondary bg-light-secondary-container p-gutter-sm flex flex-col gap-gutter-xs';
              li.innerHTML =
                '<span class="font-code text-code-md text-light-on-secondary-container" data-design-text-token="code-md">' + n + ' ÷ ' + d + ' = ' + quociente + ' (resto 0)</span>' +
                '<span class="font-label text-label-sm text-light-secondary" data-design-text-token="label-sm">Divisor exato — verificação encerrada</span>';
              stepsList.appendChild(li);
              break;
            } else {
              li.className = 'rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-sm flex items-center justify-between gap-gutter-sm';
              li.innerHTML =
                '<span class="font-code text-code-md text-light-on-surface" data-design-text-token="code-md">' + n + ' ÷ ' + d + ' = ' + quociente + ' (resto ' + resto + ')</span>' +
                '<span class="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Não divide</span>';
              stepsList.appendChild(li);
            }
          }
          if (primo) {
            const endLi = document.createElement('li');
            endLi.className = 'rounded border border-success bg-success-container p-gutter-sm flex items-center justify-between gap-gutter-sm';
            const endLabel = n === 2 ? '2 é o único primo par — é primo!' : 'Nenhum divisor — é primo!';
            endLi.innerHTML =
              '<span class="font-code text-code-md text-on-success-container" data-design-text-token="code-md">Fim (√' + n + ' ≈ ' + Math.sqrt(n).toFixed(2) + ')</span>' +
              '<span class="font-label text-label-sm text-on-success-container" data-design-text-token="label-sm">' + endLabel + '</span>';
            stepsList.appendChild(endLi);
          }
        }

        resultLabel.textContent = 'Resultado de ehPrimo(' + n + ')';
        resultValue.textContent = primo ? 'true — É número primo' : 'false — Não é primo';

        if (primo) {
          resultBox.className = 'rounded-md bg-success-container border border-success p-gutter-md flex flex-col gap-gutter-sm';
          resultLabel.className = 'font-label text-label-sm text-on-success-container';
          resultValue.className = 'font-code text-headline-sm text-on-success-container';
          resultReason.className = 'font-body text-body-sm text-on-success-container';
          resultReason.textContent = n === 2
            ? '2 é o menor número primo e o único primo par.'
            : 'Nenhum divisor exato encontrado entre 2 e √' + n + ' (' + Math.floor(Math.sqrt(n)) + ').';
          if (resultBadge) {
            resultBadge.className = 'inline-flex items-center gap-gutter-xs rounded-full bg-success-container border border-success text-on-success-container px-gutter-md py-gutter-xs font-label text-label-sm';
          }
          if (resultBadgeIcon) resultBadgeIcon.textContent = 'check_circle';
          if (resultBadgeText) resultBadgeText.textContent = 'Nenhum divisor exato';
        } else {
          resultBox.className = 'rounded-md bg-light-primary-tint border border-light-primary p-gutter-md flex flex-col gap-gutter-sm';
          resultLabel.className = 'font-label text-label-sm text-light-on-primary-tint';
          resultValue.className = 'font-code text-headline-sm text-light-primary';
          resultReason.className = 'font-body text-body-sm text-light-on-primary-tint';
          resultReason.textContent = n <= 1
            ? 'Por definição matemática, ' + n + ' não é classificado como primo.'
            : 'Divisível por ' + divisorEncontrado + ', portanto possui divisor além de 1 e dele mesmo.';
          if (resultBadge) {
            resultBadge.className = 'inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-primary text-light-primary px-gutter-md py-gutter-xs font-label text-label-sm';
          }
          if (resultBadgeIcon) resultBadgeIcon.textContent = 'info';
          if (resultBadgeText) {
            resultBadgeText.textContent = n <= 1 ? 'Não primo por definição' : 'Divisível por ' + divisorEncontrado;
          }
        }

        void resultBox.offsetWidth;
        resultBox.classList.add('animate-result');

        saveHistory(n, primo);
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        executar(input.value);
      });

      document.querySelectorAll('.prime-example').forEach(function (exBtn) {
        exBtn.addEventListener('click', function () {
          input.value = exBtn.getAttribute('data-example');
          executar(input.value);
        });
      });

      const copyBtn = document.getElementById('copy-prime-code');
      const copyIcon = document.getElementById('copy-prime-icon');
      const copyLabel = document.getElementById('copy-prime-label');
      const codeBlock = document.getElementById('prime-code-block');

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

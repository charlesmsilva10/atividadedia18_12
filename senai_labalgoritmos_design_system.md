---
name: "SENAI LabAlgoritmos — Design System"
description: "Identidade institucional inspirada no Portal SENAI Tocantins para o laboratório interativo de algoritmos clássicos, combinando azul institucional, laranja de ação e clareza pedagógica."
---

## Overview

O sistema visual do **SENAI LabAlgoritmos** traduz a identidade institucional do Portal SENAI Tocantins (confiança técnica, ensino profissionalizante e inovação industrial) para uma aplicação educacional interativa. O layout prioriza leitura clara, hierarquia estruturada e destaque visual para cada etapa dos algoritmos clássicos, evitando ruído visual para que estudantes iniciantes compreendam entradas, validações, código-fonte e execução passo a passo.

O estilo segue a linha **Corporate / Modern** em modo claro, com superfícies brancas elevadas sobre fundo cinza-azulado frio, cabeçalho institucional azul profundo e acentos em laranja para chamadas principais de ação e estados ativos de comparação.

## Colors

A paleta deriva diretamente do azul institucional do SENAI (`#004B87`) e do laranja de destaque (`#F26522`), garantindo contraste WCAG AA em todos os pares de texto e superfície.

- **Primary:** Azul institucional profundo para barra superior, títulos de destaque e ações principais.
- **Secondary:** Laranja técnico para destaques de interação, badges de etapa ativa e indicadores de troca.
- **Success / Warning / Error:** Reservados exclusivamente para estados semânticos de validação, números primos, elementos ordenados e mensagens de erro.

```yaml
colors:
  senai-blue: "#004B87"
  senai-orange: "#F26522"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#003461"
    on-primary: "#FFFFFF"
    primary-container: "#004B87"
    on-primary-container: "#FFFFFF"
    primary-tint: "#EAF1FF"
    on-primary-tint: "#00315C"
    secondary: "#A63B00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEDE7"
    on-secondary-container: "#5A1C00"
    tertiary: "#572500"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F9FC"
    on-background: "#191C1E"
    surface: "#F7F9FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F7"
    surface-container: "#ECEEF1"
    surface-container-high: "#E0E3E6"
    on-surface: "#191C1E"
    on-surface-variant: "#424750"
    outline: "#727781"
    outline-variant: "#C2C6D1"
    code-surface: "#171C24"
    on-code-surface: "#ECF1FC"
```

## Typography

A tipografia combina **Red Hat Text** para títulos com presença geométrica e técnica, **Radio Canada Big** para leitura confortável em explicações pedagógicas e formulários, e **Source Code Pro** para blocos de código JavaScript e números tabulares.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Red Hat Text"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Red Hat Text"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Red Hat Text"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  code-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  code-lg:
    fontFamily: "Source Code Pro"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
```

## Layout & Spacing

O sistema utiliza um **Grid Fixo Centralizado** com largura máxima de `1280px` para desktop e **Grid Fluido** em uma coluna para mobile (`390px`), seguindo uma escala rígida de múltiplos de `4px` e `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

A hierarquia visual combina **camadas tonais** (`surface` -> `surface-container-lowest`) com **bordas sutis** (`outline-variant`) de `1px`, reservando sombras leves apenas para elementos interativos em destaque ou cartões principais.

## Shapes

Os cantos arredondados transmitem organização técnica sem rigidez excessiva: `8px` para botões e campos de entrada, `12px` para cartões internos e blocos de código, `16px` para painéis principais e `9999px` para badges de status e chips de exemplos.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

As transições são rápidas e objetivas para dar feedback imediato aos cálculos e animações passo a passo, respeitando `prefers-reduced-motion` e animando apenas `transform`, `opacity` e cores.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  result-reveal:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Didático, direto, acolhedor e técnico na medida certa para estudantes do ensino técnico e superior.
- **Idioma:** Português do Brasil (pt-BR), sem jargões desnecessários nas explicações visuais.
- **Rótulos de ação:** Sempre verbos claros no infinitivo ou imperativo (`Calcular Fibonacci`, `Testar exemplo`, `Limpar histórico`, `Explorar algoritmo`).
- **Estados de erro:** Mensagens claras indicando o que foi digitado de errado e como corrigir (ex.: "Informe um número inteiro maior ou igual a zero.").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`

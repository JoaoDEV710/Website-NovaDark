# NovaDark Studio — Landing Page

> Landing page dark e sofisticada feita com HTML, CSS e JavaScript puro. Animações de entrada e scroll com GSAP + ScrollTrigger, cursor personalizado, spotlight que segue o mouse, efeito magnético em botões e cards, contador animado, grain overlay cinematográfico e layout totalmente responsivo com menu hambúrguer animado.

---

## ✦ Preview

![NovaDark Preview](https://via.placeholder.com/1200x600/080808/c9a84c?text=NovaDark+Studio)

---

## 🚀 Tecnologias

- **HTML5** — Estrutura semântica
- **CSS3** — Variáveis CSS, `clamp()`, Grid, Flexbox, animações
- **JavaScript (ES6+)** — Manipulação de DOM e eventos
- **[GSAP 3](https://greensock.com/gsap/)** — Animações de entrada e efeitos
- **[ScrollTrigger](https://greensock.com/scrolltrigger/)** — Animações acionadas pelo scroll
- **Google Fonts** — Cormorant Garamond + Syne

---

## ✨ Funcionalidades

- **Cursor personalizado** com ponto dourado via CSS `::after`
- **Spotlight radial** que segue o mouse em tempo real
- **Grain overlay** cinematográfico com SVG `feTurbulence`
- **Hero animado** com timeline GSAP e stagger nas linhas do título
- **ScrollTrigger** em todas as seções com `toggleActions` reverso
- **Efeito magnético** em cards e botões (atração + `elastic.out`)
- **Glow dinâmico** nos cards que segue a posição do mouse
- **Contador de números** animado ao entrar na viewport
- **Parallax** nas linhas de fundo do hero
- **Menu hambúrguer** com animação GSAP nas barras
- **Design responsivo** com breakpoint mobile em 768px

---

## 📁 Estrutura

```
novadark/
├── index.html   # Estrutura e conteúdo da página
├── styles.css   # Estilos, variáveis CSS e responsividade
├── script.js    # Todas as animações GSAP + ScrollTrigger
└── README.md
```

---

## ⚡ Como usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/novadark.git
   ```

2. Acesse a pasta:
   ```bash
   cd novadark
   ```

3. Abra o `index.html` no navegador — não precisa de servidor ou build.

> **Dica:** Para melhor experiência em desenvolvimento, use a extensão **Live Server** no VS Code.

---

## 🎨 Paleta de Cores

| Token CSS        | Valor                      | Uso                        |
|------------------|----------------------------|----------------------------|
| `--bg`           | `#080808`                  | Fundo principal            |
| `--bg-2`         | `#0f0f0f`                  | Fundo seções alternadas    |
| `--gold`         | `#c9a84c`                  | Cor de destaque / accent   |
| `--gold-dim`     | `rgba(201,168,76,0.15)`    | Glow e hover suave         |
| `--white`        | `#f0ede6`                  | Texto principal            |
| `--muted`        | `rgba(240,237,230,0.45)`   | Texto secundário           |
| `--border`       | `rgba(255,255,255,0.07)`   | Bordas e divisores         |

---

## 📖 Aprendizados GSAP aplicados

```js
// Timeline com stagger
gsap.timeline().from(heroLines, { yPercent: 110, stagger: 0.12 })

// ScrollTrigger com reverso
gsap.from('.card', {
  scrollTrigger: { trigger: '.cards-grid', toggleActions: 'play none none reverse' },
  opacity: 0, y: 50, stagger: 0.12
})

// Efeito magnético com elastic
card.addEventListener('mouseleave', () => {
  gsap.to(card, { x: 0, y: 0, ease: 'elastic.out(1, 0.4)' })
})

// Contador animado
gsap.to({ val: 0 }, { val: 48, onUpdate() { el.textContent = Math.round(this.targets()[0].val) } })
```

---

<p align="center">Feito com ✦ por João</p>

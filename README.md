<p align="center">
  <img src="./docs/assets/banner_hero_1600x900.png" alt="Web-N-OS Banner Oficial" width="100%" />
</p>

<p align="center">
  <img src="./docs/assets/icone_512.png" alt="Icone Web-N-OS" width="96" />
</p>

# Web-N-OS

<p align="left">
  <img src="https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JavaScript-6366F1?style=flat-square" alt="Stack HTML5, CSS3 e JavaScript" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <img src="https://img.shields.io/badge/Execucao-100%25%20Offline-38BDF8?style=flat-square" alt="Execucao 100 por cento offline" />
  <a href="https://edvan.org/projetos/web-n-os/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-edvan.org-0D1117?style=flat-square" alt="Demonstracao no edvan.org" /></a>
</p>

Ambiente de area de trabalho web desenvolvido em **HTML5**, **CSS3** e **JavaScript puro** (sem frameworks nem dependencias externas) para executar janelas arrastaveis, Modo Foco, launcher de aplicativos e terminal interativo diretamente no navegador, 100% offline.

---

## Funcionalidades e Arquitetura

- **Papel de Parede SVG Fluido (`index.html`):** gradiente radial triplo animado nativamente no navegador sobre fundo escuro (`#000`), com alternancia em tela cheia via API do navegador (`telaG()`).
- **Gerenciador de Janelas Proprio (`base/base.js`, `base/base.css`):** janelas em vidro escuro translucido (`backdrop-filter`) arrastaveis pelo cabecalho ou titulo, redimensionaveis, ordenadas por `z-index`, com preservacao exata das dimensoes ao maximizar e restaurar.
- **Modo Foco e Hit-Test em `.btnJanela`:** os controles circulares da barra executam Fechar, Modo Foco (`#camadaEscura` unica e clicavel) e Maximizar/Restaurar, mantendo janelas altas centralizadas sem corte no topo.
- **Barra Global e Launcher (`#tudo`):** dock flutuante centralizada com 5 atalhos, relogio em tempo real, controles rapidos e grade launcher rolavel de 17 cartoes em desktop e mobile (`390x844`) sem overflow horizontal.
- **Terminal Integrado (`base/sysd/libin/terminal.js`):** console em verde neon com historico navegavel de ate 10 comandos pelas setas e 8 comandos reais (`ajuda`, `limpar`, `oie`, `horas`, `dir`, `sobre`, `big`, `sair`).
- **Apps Embutidos Sob Demanda:** carregamento via `IntersectionObserver` em `iframe` para **2048** (`base/apps/2048/`), **Painel de Senhas - SS** (`base/apps/ss/` com chamadas normais/preferenciais e historico), **Sistema N** (`base/sysd/progs/apps/exep/`) e **Web-N-OS Info**.

---

## Capturas Reais (Desktop e Mobile)

| Desktop Inicial com SVG Fluido e Dock | Janelas 2048, Sistema N e Terminal Abertos |
| :---: | :---: |
| ![Web-N-OS Desktop Inicial](./docs/assets/prints/01_desktop_inicial.png) | ![Web-N-OS Janelas Abertas](./docs/assets/prints/02_janelas_abertas.png) |

| Painel Senhas-S em Modo Foco (Desktop) | Launcher Responsivo em Mobile (`390x844`) |
| :---: | :---: |
| ![Web-N-OS Modo Foco Senhas-S](./docs/assets/prints/03_modo_foco_ou_app.png) | ![Web-N-OS Launcher Mobile](./docs/assets/prints/04_mobile.png) |

---

## Stack Tecnica

| Camada | Tecnologias |
| :--- | :--- |
| **Interface Desktop** | HTML5, CSS3 (`backdrop-filter`, gradientes SVG animados, media queries responsivas) |
| **Gerenciador e Terminal** | JavaScript puro (ES5/ES6 DOM, `IntersectionObserver`, `Fullscreen API`) |
| **Apps Embutidos** | `2048` (`base/apps/2048/`), `Senhas-S` (`base/apps/ss/`), `Sistema N` (`base/sysd/progs/apps/exep/`) |

---

## Como Executar Localmente

1. Clone o repositorio:

```bash
git clone https://github.com/Edvan-Pinheiro/Web-N-OS.git
cd Web-N-OS
```

2. Sirva a pasta via HTTP local (ou em qualquer servidor estatico):

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Links Oficiais

- **Demonstracao ao Vivo:** [https://edvan.org/projetos/projeto/Web-N-OS-main/](https://edvan.org/projetos/projeto/Web-N-OS-main/)
- **Pagina do Projeto:** [https://edvan.org/projetos/web-n-os/](https://edvan.org/projetos/web-n-os/)
- **Portfolio Oficial:** [https://edvan.org](https://edvan.org)
- **GitLab Oficial:** [https://gitlab.com/edvan.org](https://gitlab.com/edvan.org)
- **GitHub:** [https://github.com/Edvan-Pinheiro/Web-N-OS](https://github.com/Edvan-Pinheiro/Web-N-OS)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** | [oi.edvan.org](https://oi.edvan.org) | [contato@edvan.org](mailto:contato@edvan.org)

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

- **Gerenciador de Janelas Proprio (`base/base.js`):** 9 elementos `.janela` arrastaveis e redimensionaveis, ordenacao automatica por `z-index` e alternancia de tela cheia.
- **Hit-Test por Coordenada em `.btnJanela`:** um unico elemento com pseudoelementos `::before` e `::after` avalia `event.clientX` para executar Fechar, Modo Foco ou Maximizar.
- **Modo Foco (`#camadaEscura`):** escurece o fundo e destaca a janela selecionada para reduzir distracao visual durante o uso.
- **Terminal Integrado (`base/sysd/libin/terminal.js`):** interpretador com historico navegavel de ate 10 comandos pelas setas e 8 comandos reais (`ajuda`, `limpar`, `oie`, `horas`, `dir`, `sobre`, `big`, `sair`), lendo resolucao e idioma reais da sessao.
- **Launcher e Apps Sob Demanda:** barra inferior de 5 atalhos, launcher `#tudo` com 17 icones e carregamento sob demanda via `IntersectionObserver` e `iframe` para os aplicativos locais (`2048`, `Senhas-S` e `Sistema N`), compativel com subpastas e politicas CSP estritas.

---

## Capturas Reais (Desktop e Mobile)

| Janelas 2048 e Terminal em Execucao (Desktop) | Painel Senhas-S em Modo Foco Maximizado (Desktop) |
| :---: | :---: |
| ![Web-N-OS Desktop 2048 e Terminal](./docs/assets/prints/desktop_1.png) | ![Web-N-OS Modo Foco Senhas-S](./docs/assets/prints/desktop_2.png) |

| Responsivo Mobile (`390x844` sem overflow horizontal) |
| :---: |
| ![Web-N-OS Mobile 2048](./docs/assets/prints/mobile_1.png) |

---

## Stack Tecnica

| Camada | Tecnologias |
| :--- | :--- |
| **Interface Desktop** | HTML5 semantico, CSS3 (`backdrop-filter`, gradientes SVG animados, media queries) |
| **Gerenciador e Terminal** | JavaScript puro (ES5/ES6 DOM, `IntersectionObserver`, `Fullscreen API`) |
| **Apps Embutidos** | `2048` (`base/apps/2048/`), `Senhas-S` (`base/apps/ss/`), `Sistema N` (`base/sysd/progs/apps/exep/`) |

---

## Como Executar Localmente

1. Clone o repositorio:

```bash
git clone https://github.com/Edvan-Pinheiro/Web-N-OS.git
cd Web-N-OS
```

2. Sirva a pasta via HTTP local (ou abra em qualquer servidor estatico):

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

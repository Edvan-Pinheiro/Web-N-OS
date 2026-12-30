{// Coisas da Janela
    const janelas = document.querySelectorAll('.janela')
    janelas.forEach(janela => {
        let isDragging = false
        let offsetX, offsetY
        const iniciarArraste = (e) => {
            const barra = e.target.closest('.barraJanela')
            if (barra && janela.contains(barra) && !e.target.closest('.btnJanela') && !e.target.closest('z')) {
                isDragging = true
                const janelaRect = janela.getBoundingClientRect()
                offsetX = e.clientX - janelaRect.left - (janelaRect.width / 2)
                offsetY = e.clientY - janelaRect.top - (janelaRect.height / 2)
                janela.style.userSelect = 'none'
                janela.style.cursor = 'grabbing'
            }
        }
        const pararArraste = () => {
            if (isDragging) {
                isDragging = false
                janela.style.userSelect = 'auto'
                janela.style.cursor = 'default'
            }
        }
        const arrastarJanela = (e) => {
            const isMaximizada = janela.classList.contains('maximizada')
            if (!isMaximizada && isDragging) {
                const halfH = janela.offsetHeight / 2
                const minY = halfH + 4
                const maxY = Math.max(minY, window.innerHeight - 70 - halfH + 80)
                const jX = Math.max(20, Math.min(window.innerWidth - 20, e.clientX - offsetX))
                const jY = Math.max(minY, Math.min(maxY, e.clientY - offsetY))
                janela.style.left = `${jX}px`
                janela.style.top = `${jY}px`
            }
        }
        janela.addEventListener('mousedown', iniciarArraste)
        document.addEventListener('mouseup', pararArraste)
        document.addEventListener('mousemove', arrastarJanela)
    })
    //------------------------------------------
    // Adiciona eventos de clique nos botões da janela
    document.addEventListener('DOMContentLoaded', function () {
        var btnjj = document.querySelectorAll('.btnJanela')
        btnjj.forEach(function (btnjj) {
            btnjj.addEventListener('click', function (event) {
                var rect = btnjj.getBoundingClientRect()
                var x = event.clientX - rect.left
                var y = event.clientY - rect.top
                if (y < 0 || y > rect.height) {
                    return
                }
                // Região para Fechar (0 pixels de distância à direita)
                if (x >= 0 && x <= rect.width) {
                    var janelaId = btnjj.closest('.janela').id
                    fecharJanela(janelaId)
                    removerCamadaEscura()
                }
                // Região para Focar a janela (20 pixels à direita)
                else if (x >= 20 && x <= 20 + rect.width) {
                    var janelaA = btnjj.closest('.janela').id
                    var jID = document.getElementById(janelaA)
                    var isFocos = jID.classList.contains('f')
                    if (isFocos) {
                        jID.style.border = '1px solid #444'
                        removerCamadaEscura()
                        jID.classList.remove('f')
                    } else {
                        adicionarCamadaEscura(jID)
                    }
                }
                // Região de clique para Maximizar (40 pixels à direita)
                else if (x >= 40 && x <= 40 + rect.width) {
                    var janela = btnjj.closest('.janela')
                    var isMaximizada = janela.classList.contains('maximizada')
                    if (isMaximizada) {
                        janela.style.width = janela.dataset.origWidth || ''
                        janela.style.height = janela.dataset.origHeight || ''
                        janela.style.minWidth = janela.dataset.origMinWidth || ''
                        janela.style.minHeight = janela.dataset.origMinHeight || ''
                        janela.style.top = janela.dataset.origTop || ''
                        janela.style.left = janela.dataset.origLeft || ''
                        janela.style.resize = 'both'
                        janela.style.borderRadius = '8px'
                        janela.classList.remove('maximizada')
                    } else {
                        janela.dataset.origWidth = janela.style.width || ''
                        janela.dataset.origHeight = janela.style.height || ''
                        janela.dataset.origMinWidth = janela.style.minWidth || ''
                        janela.dataset.origMinHeight = janela.style.minHeight || ''
                        janela.dataset.origTop = janela.style.top || ''
                        janela.dataset.origLeft = janela.style.left || ''
                        janela.style.width = 'calc(100% - 16px)'
                        janela.style.height = 'calc(100% - 82px)'
                        janela.style.minWidth = '0px'
                        janela.style.minHeight = '0px'
                        janela.style.top = 'calc(50% - 35px)'
                        janela.style.left = '50%'
                        janela.style.resize = 'none'
                        janela.style.borderRadius = '0px'
                        janela.classList.add('maximizada')
                    }
                }
            })
        })
    })
    //------------------------------------------
    // Fecha janela
    function fecharJanela(janelaId) {
        var div = document.getElementById(janelaId)
        if (div) {
            if (div.classList.contains('f')) {
                removerCamadaEscura()
            }
            div.style.display = 'none'
            div.style.border = '1px solid #444'
            div.classList.remove('f')
        }
    }
    window.fecharJanela = fecharJanela
    //------------------------------------------
    // Função para adicionar a camada escura
    function adicionarCamadaEscura(janeladeFoco) {
        removerCamadaEscura()
        trazerParaFrente(janeladeFoco)
        var camadaEscura = document.createElement('div')
        camadaEscura.id = 'camadaEscura'
        camadaEscura.style.position = 'fixed'
        camadaEscura.style.top = '0'
        camadaEscura.style.left = '0'
        camadaEscura.style.width = '100%'
        camadaEscura.style.height = '100%'
        camadaEscura.style.backgroundColor = '#0005'
        var focoZ = Math.max(2, parseInt(getComputedStyle(janeladeFoco).zIndex, 10) || 2)
        janeladeFoco.style.zIndex = String(focoZ)
        janeladeFoco.style.border = '1px solid #ccc'
        janeladeFoco.classList.add('f')
        camadaEscura.style.zIndex = String(focoZ - 1)
        camadaEscura.addEventListener('click', removerCamadaEscura)
        document.body.appendChild(camadaEscura)
    }
    //--------------------------------------
    // Função para remover a camada escura
    function removerCamadaEscura() {
        document.querySelectorAll('#camadaEscura').forEach(function (el) {
            if (el.parentNode) {
                el.parentNode.removeChild(el)
            }
        })
        document.querySelectorAll('.janela.f').forEach(function (j) {
            j.classList.remove('f')
            j.style.border = '1px solid #444'
        })
    }
    //--------------------------------------
    function mostrarAvisoModulo(nomeApp) {
        var antigo = document.getElementById('webnos-toast')
        if (antigo && antigo.parentNode) antigo.parentNode.removeChild(antigo)
        var toast = document.createElement('div')
        toast.id = 'webnos-toast'
        toast.textContent = nomeApp + ': modulo em desenvolvimento nesta versao.'
        toast.style.cssText = 'position:fixed;bottom:72px;left:50%;transform:translateX(-50%);background:#111d;color:#f8fafc;border:1px solid #555;padding:8px 16px;border-radius:10px;font-family:monospace;font-size:13px;z-index:99999;backdrop-filter:blur(12px);'
        document.body.appendChild(toast)
        setTimeout(function () {
            if (toast.parentNode) toast.parentNode.removeChild(toast)
        }, 2600)
    }
    // Abrir novas janelas
    document.addEventListener('DOMContentLoaded', configurarMenuGlobal)
    function configurarMenuGlobal() {
        var imagensComDataTarget = document.querySelectorAll('img[data-target]')
        imagensComDataTarget.forEach(function (imagem) {
            imagem.addEventListener('click', function () {
                var dataTarget = imagem.getAttribute('data-target')
                if (dataTarget && dataTarget !== '...') {
                    var janelaSelecionada = document.getElementById(dataTarget)
                    if (janelaSelecionada) {
                        removerCamadaEscura()
                        if (dataTarget !== 'tudo') {
                            fecharJanela('tudo')
                        }
                        mostraJanela(janelaSelecionada)
                        if (dataTarget === 'Terminal') {
                            var inp = document.getElementById('input')
                            if (inp) setTimeout(function () { inp.focus() }, 50)
                        }
                        return
                    }
                }
                var label = imagem.parentElement ? imagem.parentElement.textContent.trim() : 'App'
                mostrarAvisoModulo(label || 'App')
            })
        })
        var miniBotoes = document.querySelectorAll('.itensGlobal z')
        if (miniBotoes.length >= 4) {
            miniBotoes[0].title = 'Todos os Itens'
            miniBotoes[0].addEventListener('click', function () {
                var j = document.getElementById('tudo')
                if (j) mostraJanela(j)
            })
            miniBotoes[1].title = 'Terminal'
            miniBotoes[1].addEventListener('click', function () {
                var j = document.getElementById('Terminal')
                if (j) {
                    mostraJanela(j)
                    var inp = document.getElementById('input')
                    if (inp) setTimeout(function () { inp.focus() }, 50)
                }
            })
            miniBotoes[2].title = 'Minimizar todas as janelas'
            miniBotoes[2].addEventListener('click', function () {
                removerCamadaEscura()
                document.querySelectorAll('.janela').forEach(function (j) { fecharJanela(j.id) })
            })
            miniBotoes[3].title = 'Configuracoes'
            miniBotoes[3].addEventListener('click', function () {
                var j = document.getElementById('conf')
                if (j) mostraJanela(j)
            })
        }
    }
    //------------------------------------------
    // Mostrar janela
    function mostraJanela(janela) {
        janela.style.display = 'block'
        trazerParaFrente(janela)
    }
    //------------------------------------------
    // Trazer a janela para frente
    function trazerParaFrente(janela) {
        var janelas = document.querySelectorAll('.janela')
        var maxZIndex = 0
        janelas.forEach(function (otherJanela) {
            var zIndex = parseInt(getComputedStyle(otherJanela).zIndex)
            maxZIndex = Math.max(maxZIndex, zIndex)
        })
        janela.style.zIndex = (maxZIndex + 1).toString()
    }
    //------------------------------------------
    // Trazer janela visivel para a frente
    document.addEventListener('DOMContentLoaded', function () {
        // Seleciona todas as janelas pela classe 'janela'
        var janelas = document.querySelectorAll('.janela')
        // Adiciona um ouvinte de evento de clique para cada janela
        janelas.forEach(function (janela) {
            janela.addEventListener('mousedown', function () {
                trazerParaFrente(janela)
            })
        })
    })
}//------------------------------------------
// Tela cheia
function telaG() {
    const isFs = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement
    if (isFs) {
        if (document.exitFullscreen) {
            document.exitFullscreen()
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen()
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen()
        }
        return
    }
    const element = document.documentElement
    if (element.requestFullscreen) {
        element.requestFullscreen()
    } else if (element.mozRequestFullScreen) {// Firefox
        element.mozRequestFullScreen()
    } else if (element.webkitRequestFullscreen) {// Chrome, Safari e Opera
        element.webkitRequestFullscreen()
    } else if (element.msRequestFullscreen) {// Internet Explorer/Edge
        element.msRequestFullscreen()
    }
}
//------------------------------------------
// Horario
function atualizarHoraData() {
    const agora = new Date()
    const horas = String(agora.getHours()).padStart(2, '0')
    const minutos = String(agora.getMinutes()).padStart(2, '0')
    const segundos = String(agora.getSeconds()).padStart(2, '0')

    const formato = `${horas}:${minutos}:${segundos}`
    document.getElementById('horas').textContent = formato
}
atualizarHoraData()
setInterval(atualizarHoraData, 1000)
//------------------------------------------
// Carregar janela quando visivel na tela
document.addEventListener('DOMContentLoaded', function () {
    var janelas = document.querySelectorAll('.janela')
    var options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    }
    function handleIntersection(entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var mediaElement = entry.target.querySelector('iframe, object')
                if (mediaElement) {
                    var dataSrc = mediaElement.getAttribute('data-src')
                    if (dataSrc) {
                        if (mediaElement.tagName === 'IFRAME') {
                            mediaElement.setAttribute('src', dataSrc)
                        } else {
                            mediaElement.setAttribute('data', dataSrc)
                        }
                        mediaElement.removeAttribute('data-src')
                    }
                }
                observer.unobserve(entry.target)
            }
        })
    }
    var observer = new IntersectionObserver(handleIntersection, options)
    janelas.forEach(function (janela) {
        observer.observe(janela)
    })
})
//------------------------------------------
// Função para obter informações do navegador e da máquina do usuário
function obterInformacoesUsuario() {
    var infoMaster = document.getElementById('infoM')
    var infoElement = document.getElementById('infoi')

    var logo = '<h1>_..._._......._......._.._.........___..___<br>|.|.|.|.___|.|.__.___|\\|.|..___.../._.\\/__\\<br>|.|.|.|/._.\\\'_.\\|___||.`..|.|___|.(_).|.__/<br>|_|_|_|\\___|_.__/....|_|\\_|.....\\___/|___/<br><b>Web-N-OS</b></h1>'
    // Informações do navegador
    var navegadorInfo = navigator.userAgent
    // Informações da tela
    var telaInfo = 'Resolução da Tela: <strong>' + window.innerWidth + '</strong>px. por: <strong>' + window.innerHeight + '</strong>px.'
    // Idioma do navegador
    var idiomaNavegador = 'Idioma do Sistema: ' + navigator.language
    // Plataforma do sistema operacional
    var plataformaSistema = 'Plataforma de <strong>emulação:</strong> ' + navigator.platform
    // Adiciona as informações ao elemento na página
    infoElement.innerHTML = navegadorInfo + '<br><br><br><hr>' + telaInfo + '<br>' + plataformaSistema
    infoMaster.innerHTML = '<strong>Web-N-OS</strong> v:0.0.2<br><hr>' + idiomaNavegador + '<br>' + logo
    // Adicionar mais informações específicas, se possível
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        infoElement.innerHTML += '<br><br>Preferência de Esquema de Cores: <strong>Escuro</strong>'
    } else {
        infoElement.innerHTML += '<br><br>Preferência de Esquema de Cores: <strong>Claro</strong>'
    }
}
// Chama a função ao carregar a página
obterInformacoesUsuario()
//------------------------------------------
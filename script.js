document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. CONTROLE DE ACESSIBILIDADE (FONTE E CONTRASTE)
       ========================================================================== */
    const btnFontIncrease = document.getElementById('btn-font-increase');
    const btnFontDecrease = document.getElementById('btn-font-decrease');
    const btnContrast = document.getElementById('btn-contrast');
    
    // Controle de tamanho de fonte corporativa escalável
    let currentFontSize = 16; 

    btnFontIncrease.addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        }
    });

    btnFontDecrease.addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        }
    });

    // Chaveamento de Alto Contraste com blindagem estrita aplicada no CSS
    btnContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });


    /* ==========================================================================
       2. CARROSSEL DE IMPACTO (DATA DRIVEN ARRAY RENDER)
       ========================================================================== */
    const arrayImpacto = [
        {
            titulo: "Crédito Rural e Fomento Estratégico",
            descricao: "Facilitamos o acesso a linhas de financiamento sustentáveis (PRONAF), permitindo investimentos em infraestrutura e insumos tecnológicos de ponta para pequenas propriedades.",
            metrica: "+R$4.2M",
            subtexto: "Injetados na economia local",
            icone: "fa-solid fa-comments-dollar"
        },
        {
            titulo: "Agroecologia e Manejo de Precisão",
            descricao: "Implementamos sistemas de transição agroecológica monitorada, combinando o conhecimento geracional com análise de solo via dados digitais.",
            metrica: "850+",
            subtexto: "Hectares regenerados",
            icone: "fa-solid fa-leaf"
        },
        {
            titulo: "Circuitos Curtos de Comercialização",
            descricao: "Eliminamos intermediários abusivos ligando diretamente as cooperativas regionais aos mercados institucionais (PNAE/PAA) e redes de supermercados gourmet na capital.",
            metrica: "+120%",
            subtexto: "De aumento na margem de lucro",
            icone: "fa-solid fa-route"
        }
    ];

    const containerCarrossel = document.getElementById('carousel-dynamic-container');

    if (containerCarrossel) {
        // Renderização estrutural limpa do carrossel
        let htmlInner = `<div class="carousel-inner" id="carousel-inner-track">`;
        
        arrayImpacto.forEach(item => {
            htmlInner += `
                <div class="carousel-item">
                    <div class="carousel-card">
                        <div class="carousel-item-content">
                            <span class="badge">Resultado Comprovado</span>
                            <h3>${item.titulo}</h3>
                            <p>${item.descricao}</p>
                            <div class="carousel-metric">${item.metrica}</div>
                            <small style="color: var(--text-muted); font-weight:500;">${item.subtexto}</small>
                        </div>
                        <div class="carousel-item-visual">
                            <i class="${item.icone}"></i>
                        </div>
                    </div>
                </div>
            `;
        });
        
        htmlInner += `</div>`;
        // Controles de navegação do carrossel
        htmlInner += `
            <div class="carousel-controls">
                <button class="carousel-btn" id="carousel-prev" aria-label="Slide Anterior"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="carousel-btn" id="carousel-next" aria-label="Próximo Slide"><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        `;
        
        containerCarrossel.innerHTML = htmlInner;

        // Lógica de Movimentação do Carrossel
        const track = document.getElementById('carousel-inner-track');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');
        let indiceAtual = 0;

        function atualizarCarrossel() {
            track.style.transform = `translateX(-${indiceAtual * 100}%)`;
        }

        nextBtn.addEventListener('click', () => {
            indiceAtual = (indiceAtual + 1) % arrayImpacto.length;
            atualizarCarrossel();
        });

        prevBtn.addEventListener('click', () => {
            indiceAtual = (indiceAtual - 1 + arrayImpacto.length) % arrayImpacto.length;
            atualizarCarrossel();
        });
    }


    /* ==========================================================================
       3. ACORDEÃO DINÂMICO DE DUVIDAS (FAQ)
       ========================================================================== */
    const arrayFAQ = [
        {
            pergunta: "Como o pequeno produtor pode se cadastrar e receber assistência?",
            resposta: "O produtor pode realizar o pré-cadastro diretamente no site na seção de contatos ou procurar uma das cooperativas parceiras integradas no território da Região Central."
        },
        {
            pergunta: "De que forma as universidades e pesquisadores podem colaborar?",
            resposta: "Disponibilizamos editais de fluxo contínuo para projetos de extensão. Pesquisadores podem usar nossa base territorial de dados para validar estudos de caso em manejo ecológico e sucessão familiar."
        },
        {
            pergunta: "Como funciona a logística de distribuição de produtos para compradores externos?",
            resposta: "Utilizamos uma rede centralizada de packing houses estrategicamente distribuídas na região, consolidando a produção familiar para atender demandas de grande escala com padrão de rastreabilidade garantido."
        }
    ];

    const containerAccordion = document.getElementById('accordion-dynamic-container');

    if (containerAccordion) {
        arrayFAQ.forEach((item, index) => {
            const itemAccordion = document.createElement('div');
            itemAccordion.classList.add('accordion-item');
            
            itemAccordion.innerHTML = `
                <button class="accordion-header" aria-expanded="false" aria-controls="faq-answer-${index}">
                    <span>${item.pergunta}</span>
                    <i class="fa-solid fa-chevron-down accordion-icon"></i>
                </button>
                <div id="faq-answer-${index}" class="accordion-content">
                    <p>${item.resposta}</p>
                </div>
            `;
            
            containerAccordion.appendChild(itemAccordion);
        });

        // Eventos para colapsar/expandir itens de forma exclusiva
        const headers = containerAccordion.querySelectorAll('.accordion-header');

        headers.forEach(header => {
            header.addEventListener('click', function() {
                const itemPai = this.parentElement;
                const estaAtivo = itemPai.classList.contains('active');
                
                // Fecha todos os itens abertos para manter a interface limpa
                containerAccordion.querySelectorAll('.accordion-item').forEach(item => {
                    item.classList.remove('active');
                    item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                });

                if (!estaAtivo) {
                    itemPai.classList.add('active');
                    this.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }


    /* ==========================================================================
       4. CAPTURA DE LEADS (SUBMIT SIMULADO COM VALIDAÇÃO)
       ========================================================================== */
    const leadForm = document.getElementById('lead-form');
    const successMsg = document.getElementById('form-success-msg');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulação de requisição de backend assíncrona bem-sucedida
            leadForm.style.display = 'none';
            successMsg.style.display = 'flex';
        });
    }
});
/* ============================================
   JAVASCRIPT - PETSHOP AMIGO FIEL
   Fase 2 - Funcionalidades dinamicas e validacoes
   ============================================ */

// ----- FUNCAO DE INICIALIZACAO -----
document.addEventListener('DOMContentLoaded', function() {
    console.log('PetShop Amigo Fiel - Sistema carregado!');

    // Exibir data e hora atual
    exibirDataHora();
    setInterval(exibirDataHora, 1000); // Atualiza a cada segundo

    // Inicializar validacoes de formularios
    inicializarValidacoes();

    // Inicializar mascara de CPF e telefone
    inicializarMascaras();

    // Adicionar animacoes de fade-in aos elementos
    adicionarAnimacoes();
});

// ----- FUNCAO PARA EXIBIR DATA E HORA ATUAL -----
function exibirDataHora() {
    const elementoDataHora = document.getElementById('data-hora-atual');

    if (elementoDataHora) {
        const agora = new Date();

        const opcoes = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };

        const dataHoraFormatada = agora.toLocaleDateString('pt-BR', opcoes);
        elementoDataHora.textContent = dataHoraFormatada;
    }
}

// ----- VALIDACAO DO FORMULARIO DE CADASTRO -----
function inicializarValidacoes() {
    const formCadastro = document.getElementById('form-cadastro');

    if (formCadastro) {
        formCadastro.addEventListener('submit', function(event) {
            event.preventDefault();

            // Limpar mensagens de erro anteriores
            limparErros();

            let valido = true;

            // Validar nome do cliente
            const nome = document.getElementById('nome-cliente');
            if (nome && nome.value.trim().length < 3) {
                mostrarErro(nome, 'O nome deve ter pelo menos 3 caracteres');
                valido = false;
            }

            // Validar CPF
            const cpf = document.getElementById('cpf');
            if (cpf && !validarCPF(cpf.value)) {
                mostrarErro(cpf, 'CPF invalido');
                valido = false;
            }

            // Validar email
            const email = document.getElementById('email');
            if (email && !validarEmail(email.value)) {
                mostrarErro(email, 'Email invalido');
                valido = false;
            }

            // Validar telefone
            const telefone = document.getElementById('telefone');
            if (telefone && telefone.value.replace(/\D/g, '').length < 10) {
                mostrarErro(telefone, 'Telefone invalido');
                valido = false;
            }

            // Validar nome do pet
            const nomePet = document.getElementById('nome-pet');
            if (nomePet && nomePet.value.trim().length < 2) {
                mostrarErro(nomePet, 'O nome do pet deve ter pelo menos 2 caracteres');
                valido = false;
            }

            // Validar idade do pet
            const idadePet = document.getElementById('idade-pet');
            if (idadePet && (idadePet.value < 0 || idadePet.value > 30)) {
                mostrarErro(idadePet, 'A idade do pet deve estar entre 0 e 30 anos');
                valido = false;
            }

            // Se tudo estiver valido, processar o cadastro
            if (valido) {
                processarCadastro();
            }
        });
    }

    // Validacao do formulario de agendamento
    const formAgendamento = document.getElementById('form-agendamento');

    if (formAgendamento) {
        formAgendamento.addEventListener('submit', function(event) {
            event.preventDefault();

            limparErros();
            let valido = true;

            // Validar selecao de servico
            const servico = document.querySelector('input[name="servico"]:checked');
            if (!servico) {
                alert('Por favor, selecione um servico');
                valido = false;
            }

            // Validar selecao de metodo
            const metodo = document.querySelector('input[name="metodo"]:checked');
            if (!metodo) {
                alert('Por favor, selecione um metodo de agendamento');
                valido = false;
            }

            // Validar data
            const dataAgendamento = document.getElementById('data-agendamento');
            if (dataAgendamento && !validarDataAgendamento(dataAgendamento.value)) {
                mostrarErro(dataAgendamento, 'Data invalida ou no passado');
                valido = false;
            }

            // Validar horario
            const horario = document.querySelector('input[name="horario"]:checked');
            if (!horario) {
                alert('Por favor, selecione um horario');
                valido = false;
            }

            if (valido) {
                processarAgendamento();
            }
        });
    }
}

// ----- FUNCAO PARA VALIDAR CPF -----
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');

    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
        return false;
    }

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true;
}

// ----- FUNCAO PARA VALIDAR EMAIL -----
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ----- FUNCAO PARA VALIDAR DATA DE AGENDAMENTO -----
function validarDataAgendamento(data) {
    if (!data) return false;

    const dataEscolhida = new Date(data + 'T00:00:00');
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    // Verificar se a data nao esta no passado
    if (dataEscolhida < hoje) {
        return false;
    }

    // Verificar se nao e domingo (dia 0)
    if (dataEscolhida.getDay() === 0) {
        alert('Nao abrimos aos domingos. Por favor, escolha outro dia.');
        return false;
    }

    return true;
}

// ----- FUNCOES DE MASCARAS DE ENTRADA -----
function inicializarMascaras() {
    // Mascara de CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = valor;
        });
    }

    // Mascara de telefone
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            if (valor.length <= 10) {
                valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
                valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
            } else {
                valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
                valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            }
            e.target.value = valor;
        });
    }

    // Mascara de CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = valor;
        });
    }
}

// ----- FUNCOES DE EXIBICAO DE ERROS -----
function mostrarErro(elemento, mensagem) {
    elemento.classList.add('is-invalid');

    const divErro = document.createElement('div');
    divErro.className = 'invalid-feedback';
    divErro.textContent = mensagem;

    elemento.parentElement.appendChild(divErro);
}

function limparErros() {
    const elementosInvalidos = document.querySelectorAll('.is-invalid');
    elementosInvalidos.forEach(elemento => {
        elemento.classList.remove('is-invalid');
    });

    const mensagensErro = document.querySelectorAll('.invalid-feedback');
    mensagensErro.forEach(mensagem => {
        mensagem.remove();
    });
}

// ----- FUNCAO PARA PROCESSAR CADASTRO -----
function processarCadastro() {
    // Coletar dados do formulario
    const dados = {
        cliente: {
            nome: document.getElementById('nome-cliente').value,
            cpf: document.getElementById('cpf').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            endereco: document.getElementById('endereco').value,
            cep: document.getElementById('cep').value,
            cidade: document.getElementById('cidade').value,
            estado: document.getElementById('estado').value,
            sexo: document.querySelector('input[name="sexo"]:checked')?.value || ''
        },
        pet: {
            nome: document.getElementById('nome-pet').value,
            raca: document.getElementById('raca-pet').value,
            idade: document.getElementById('idade-pet').value,
            porte: document.getElementById('porte-pet').value,
            tipo: document.getElementById('tipo-pet').value
        }
    };

    // Salvar no localStorage (simulacao de banco de dados)
    localStorage.setItem('cadastro_petshop', JSON.stringify(dados));

    // Exibir mensagem de sucesso
    const mensagemDiv = document.createElement('div');
    mensagemDiv.className = 'alert alert-success mt-3 fade-in';
    mensagemDiv.innerHTML = `
        <h4>Cadastro realizado com sucesso!</h4>
        <p><strong>Cliente:</strong> ${dados.cliente.nome}</p>
        <p><strong>Pet:</strong> ${dados.pet.nome} (${dados.pet.raca})</p>
        <p>Agora voce pode <a href="agendamento.html" class="alert-link">agendar um servico</a>!</p>
    `;

    const form = document.getElementById('form-cadastro');
    form.insertAdjacentElement('afterend', mensagemDiv);
    form.reset();

    // Scroll suave ate a mensagem
    mensagemDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ----- FUNCAO PARA PROCESSAR AGENDAMENTO -----
function processarAgendamento() {
    const servico = document.querySelector('input[name="servico"]:checked').value;
    const metodo = document.querySelector('input[name="metodo"]:checked').value;
    const data = document.getElementById('data-agendamento').value;
    const horario = document.querySelector('input[name="horario"]:checked').value;

    // Recuperar dados do cadastro
    const cadastro = JSON.parse(localStorage.getItem('cadastro_petshop') || '{}');

    const agendamento = {
        servico: servico,
        metodo: metodo,
        data: data,
        horario: horario,
        cliente: cadastro.cliente?.nome || 'Cliente',
        pet: cadastro.pet?.nome || 'Pet'
    };

    // Salvar agendamento
    localStorage.setItem('agendamento_petshop', JSON.stringify(agendamento));

    // Exibir mensagem de sucesso
    const mensagemDiv = document.createElement('div');
    mensagemDiv.className = 'alert alert-success mt-3 fade-in';

    const dataFormatada = new Date(data + 'T00:00:00').toLocaleDateString('pt-BR');

    mensagemDiv.innerHTML = `
        <h4>Agendamento realizado com sucesso!</h4>
        <p><strong>Servico:</strong> ${servico === 'banho' ? 'Banho' : 'Banho e Tosa'}</p>
        <p><strong>Metodo:</strong> ${metodo === 'telebusca' ? 'Tele-busca' : 'Entrega no local'}</p>
        <p><strong>Data:</strong> ${dataFormatada}</p>
        <p><strong>Horario:</strong> ${horario}</p>
        <hr>
        <p class="mb-0">Entraremos em contato em breve para confirmar o agendamento!</p>
    `;

    const form = document.getElementById('form-agendamento');
    form.insertAdjacentElement('afterend', mensagemDiv);
    form.reset();

    // Scroll suave ate a mensagem
    mensagemDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ----- FUNCAO PARA CALCULAR VALOR DO SERVICO -----
function calcularValorServico() {
    const servico = document.querySelector('input[name="servico"]:checked');
    const metodo = document.querySelector('input[name="metodo"]:checked');
    const porte = document.getElementById('porte-servico')?.value;

    if (!servico || !metodo || !porte) return;

    let valor = 0;

    // Valores base por porte
    const valoresPorPorte = {
        pequeno: { banho: 60, tosa: 90 },
        medio: { banho: 80, tosa: 120 },
        grande: { banho: 100, tosa: 150 }
    };

    // Calcular valor base
    if (servico.value === 'banho') {
        valor = valoresPorPorte[porte].banho;
    } else {
        valor = valoresPorPorte[porte].tosa;
    }

    // Adicionar taxa de tele-busca
    if (metodo.value === 'telebusca') {
        valor += 30;
    }

    // Exibir valor calculado
    const valorDiv = document.getElementById('valor-calculado');
    if (valorDiv) {
        valorDiv.innerHTML = `<strong class="text-success">Valor estimado: R$ ${valor.toFixed(2)}</strong>`;
    }
}

// ----- FUNCAO PARA ADICIONAR ANIMACOES -----
function adicionarAnimacoes() {
    const elementos = document.querySelectorAll('section, .card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach(elemento => {
        observer.observe(elemento);
    });
}

// ----- FUNCAO PARA SELECIONAR HORARIO -----
function selecionarHorario(elemento) {
    // Remover selecao de todos os horarios
    const todosHorarios = document.querySelectorAll('.time-slot');
    todosHorarios.forEach(slot => {
        slot.classList.remove('selected');
    });

    // Adicionar selecao ao horario clicado
    elemento.classList.add('selected');

    // Marcar o radio button correspondente
    const radioId = elemento.getAttribute('data-horario');
    const radio = document.getElementById(radioId);
    if (radio) {
        radio.checked = true;
    }
}

// ----- FUNCAO PARA EXIBIR MENSAGEM DE BOAS-VINDAS -----
function exibirBoasVindas() {
    const cadastro = JSON.parse(localStorage.getItem('cadastro_petshop') || '{}');

    if (cadastro.cliente && cadastro.cliente.nome) {
        const bemVindoDiv = document.getElementById('bem-vindo');
        if (bemVindoDiv) {
            bemVindoDiv.innerHTML = `
                <div class="alert alert-info">
                    Bem-vindo(a), <strong>${cadastro.cliente.nome}</strong> e <strong>${cadastro.pet?.nome || 'seu pet'}</strong>!
                </div>
            `;
        }
    }
}

// Executar ao carregar a pagina
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', exibirBoasVindas);
} else {
    exibirBoasVindas();
}

// ----- FUNCAO PARA ATUALIZAR OPCOES DE PORTE -----
function atualizarPorte() {
    const tipoPet = document.getElementById('tipo-pet');
    const portePet = document.getElementById('porte-pet');

    if (tipoPet && portePet) {
        tipoPet.addEventListener('change', function() {
            if (this.value === 'gato') {
                portePet.innerHTML = `
                    <option value="">Selecione o porte</option>
                    <option value="pequeno">Pequeno (ate 4kg)</option>
                    <option value="medio">Medio (4kg a 7kg)</option>
                    <option value="grande">Grande (acima de 7kg)</option>
                `;
            } else if (this.value === 'cao') {
                portePet.innerHTML = `
                    <option value="">Selecione o porte</option>
                    <option value="pequeno">Pequeno (ate 10kg)</option>
                    <option value="medio">Medio (10kg a 25kg)</option>
                    <option value="grande">Grande (acima de 25kg)</option>
                `;
            }
        });
    }
}

// Inicializar atualizacao de porte
document.addEventListener('DOMContentLoaded', atualizarPorte);

// ----- CONSOLE LOG PARA DEBUG -----
console.log('Script carregado e pronto para uso!');

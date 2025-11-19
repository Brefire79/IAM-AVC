// Função para validar campos obrigatórios
function validateRequiredFields() {
    const requiredFields = [
        { id: 'talao', name: 'Número do Talão' },
        { id: 'viatura', name: 'Viatura' },
        { id: 'socorrista', name: 'Socorrista' },
        { id: 'km-inicial', name: 'KM Inicial' },
        { id: 'km-local', name: 'KM Local' },
        { id: 'local', name: 'Local da Ocorrência' },
        { id: 'nome-vitima', name: 'Nome da Vítima' },
        { id: 'documento-vitima', name: 'Documento da Vítima' },
        { id: 'endereco-vitima', name: 'Endereço da Vítima' }
    ];
    
    const missingFields = [];
    
    for (const field of requiredFields) {
        const element = document.getElementById(field.id);
        if (!element.value.trim()) {
            missingFields.push(field.name);
        }
    }
    
    if (missingFields.length > 0) {
        alert(`Por favor, preencha os seguintes campos obrigatórios:\n\n• ${missingFields.join('\n• ')}`);
        return false;
    }
    
    return true;
}

// Função para coletar dados do formulário
function collectFormData() {
    return {
        // Dados da Ocorrência
        talao: document.getElementById('talao').value,
        viatura: document.getElementById('viatura').value,
        socorrista: document.getElementById('socorrista').value,
        kmInicial: document.getElementById('km-inicial').value,
        kmLocal: document.getElementById('km-local').value,
        kmBase: document.getElementById('km-base').value || null,
        local: document.getElementById('local').value,
        historico: document.getElementById('historico').value,
        
        // Dados da Vítima
        nomeVitima: document.getElementById('nome-vitima').value,
        documentoVitima: document.getElementById('documento-vitima').value,
        idadeVitima: document.getElementById('idade-vitima').value,
        enderecoVitima: document.getElementById('endereco-vitima').value,
        telefoneVitima: document.getElementById('telefone-vitima').value,
        contatoEmergencia: document.getElementById('contato-emergencia').value
    };
}

// Função para avaliar sintomas de AVC
function evaluateAVC() {
    const sorriso = document.querySelector('input[name="sorriso"]:checked')?.value;
    const braco = document.querySelector('input[name="braco"]:checked')?.value;
    const fala = document.querySelector('input[name="fala"]:checked')?.value;
    
    const outrosSintomas = Array.from(document.querySelectorAll('input[name="outros-avc"]:checked'))
        .map(input => input.value);
    
    let severity = 0;
    
    if (sorriso === 'torto') severity += 3;
    if (braco === 'fraco') severity += 3;
    if (fala === 'dificuldade') severity += 3;
    severity += outrosSintomas.length;
    
    return {
        tipoOcorrencia: 'AVC',
        condition: 'SUSPEITA DE AVC',
        priority: severity >= 3 ? 'ALTA PRIORIDADE' : 'MÉDIA PRIORIDADE',
        time: 'CRÍTICO - Atendimento imediato necessário. Janela terapêutica: 4,5 horas',
        actions: 'Transporte IMEDIATO para hospital com capacidade de atendimento neurológico. Monitorar sinais vitais. Manter vias aéreas pérvias. Anotar horário exato do início dos sintomas.',
        severity: severity,
        symptoms: { sorriso, braco, fala, outros: outrosSintomas }
    };
}

// Função para avaliar sintomas de IAM
function evaluateIAM() {
    const dorPeito = document.querySelector('input[name="dor-peito"]:checked')?.value;
    const irradiacao = Array.from(document.querySelectorAll('input[name="irradiacao"]:checked'))
        .map(input => input.value);
    const outrosSintomas = Array.from(document.querySelectorAll('input[name="outros-iam"]:checked'))
        .map(input => input.value);
    
    let severity = 0;
    
    if (dorPeito === 'intensa') severity += 4;
    else if (dorPeito === 'moderada') severity += 3;
    else if (dorPeito === 'leve') severity += 2;
    
    severity += irradiacao.length * 2;
    severity += outrosSintomas.length;
    
    return {
        tipoOcorrencia: 'IAM',
        condition: 'SUSPEITA DE IAM',
        priority: severity >= 5 ? 'ALTA PRIORIDADE' : 'MÉDIA PRIORIDADE',
        time: 'CRÍTICO - Atendimento imediato necessário. Tempo porta-balão ideal: 90 minutos',
        actions: 'Transporte IMEDIATO para hospital com capacidade de atendimento cardiológico (hemodinâmica). Administrar oxigênio se disponível (saturação < 94%). Monitorar sinais vitais constantemente. Posicionar paciente em posição confortável.',
        severity: severity,
        symptoms: { dorPeito, irradiacao, outros: outrosSintomas }
    };
}

// Função para formatar data e hora
function formatDateTime(dateString) {
    const date = dateString ? new Date(dateString) : new Date();
    return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Função para gerar texto do relatório
function generateReportText(formData, evaluation) {
    return `
RELATÓRIO DE TRIAGEM DE EMERGÊNCIA
PMESP/CBESP
Data/Hora: ${formatDateTime()}

=== DADOS DA OCORRÊNCIA ===
Número do Talão: ${formData.talao}
Viatura: ${formData.viatura}
Socorrista: ${formData.socorrista}
KM Inicial: ${formData.kmInicial}
KM Local: ${formData.kmLocal}
KM Base: ${formData.kmBase || 'Não encerrado'}
Local: ${formData.local}
Histórico: ${formData.historico || 'Não informado'}

=== DADOS DA VÍTIMA ===
Nome: ${formData.nomeVitima}
Documento: ${formData.documentoVitima}
Idade: ${formData.idadeVitima || 'Não informado'}
Endereço: ${formData.enderecoVitima}
Telefone: ${formData.telefoneVitima || 'Não informado'}
Contato de Emergência: ${formData.contatoEmergencia || 'Não informado'}

=== AVALIAÇÃO ===
Tipo de Ocorrência: ${evaluation.tipoOcorrencia}
Condição Identificada: ${evaluation.condition}
Prioridade: ${evaluation.priority}
Tempo Crítico: ${evaluation.time}

=== AÇÕES RECOMENDADAS ===
${evaluation.actions}

=== SINTOMAS IDENTIFICADOS ===
${JSON.stringify(evaluation.symptoms, null, 2)}

Gravidade: ${evaluation.severity}/10
    `.trim();
}

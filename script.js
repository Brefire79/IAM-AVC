// Tab switching functionality
document.querySelectorAll('.tab:not(.disabled)').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
        });
        
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(`${tabId}-content`).classList.remove('hidden');
    });
});

// Salvar dados iniciais (antes de avaliar)
document.getElementById('save-initial-btn').addEventListener('click', () => {
    // Validar apenas campos básicos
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
        alert(`⚠️ Por favor, preencha os seguintes campos obrigatórios:\n\n• ${missingFields.join('\n• ')}`);
        return;
    }
    
    const formData = collectFormData();
    
    try {
        const savedOccurrence = StorageManager.saveInitialOccurrence(formData);
        
        alert(`✅ Dados iniciais salvos com sucesso!\n\n📋 ID: ${savedOccurrence.id}\n📄 Talão: ${formData.talao}\n👤 Vítima: ${formData.nomeVitima}\n\n⚠️ Lembre-se de:\n• Avaliar a vítima antes de transportar\n• Encerrar a ocorrência quando retornar à base`);
        
        // Opcional: limpar formulário
        if (confirm('Deseja limpar o formulário para uma nova ocorrência?')) {
            resetForm();
        }
    } catch (error) {
        alert('❌ Erro ao salvar os dados: ' + error.message);
    }
});

// Evaluate button functionality (modificado)
document.getElementById('evaluate-btn').addEventListener('click', () => {
    if (!validateRequiredFields()) {
        return;
    }
    
    const activeTab = document.querySelector('.tab.active').getAttribute('data-tab');
    
    // Verificar se é uma aba válida
    if (activeTab === 'trauma' || activeTab === 'outros') {
        alert('⚠️ Este tipo de ocorrência ainda não está disponível.\n\nPor favor, selecione AVC ou IAM.');
        return;
    }
    
    const formData = collectFormData();
    
    let evaluation;
    if (activeTab === 'avc') {
        evaluation = evaluateAVC();
    } else if (activeTab === 'iam') {
        evaluation = evaluateIAM();
    } else {
        alert('Tipo de ocorrência não disponível ainda.');
        return;
    }
    
    document.getElementById('condition-value').textContent = evaluation.condition;
    document.getElementById('priority-value').textContent = evaluation.priority;
    document.getElementById('time-value').textContent = evaluation.time;
    document.getElementById('actions-value').textContent = evaluation.actions;
    
    window.currentReport = { formData, evaluation };
    
    // Salvar automaticamente com avaliação
    try {
        const savedOccurrence = StorageManager.saveCompleteOccurrence(window.currentReport);
        
        // Mostrar resultado
        document.getElementById('result-content').classList.remove('hidden');
        document.getElementById('result-content').scrollIntoView({ behavior: 'smooth' });
        
        setTimeout(() => {
            alert(`✅ Avaliação registrada e salva!\n\n📋 ID: ${savedOccurrence.id}\n📄 Talão: ${formData.talao}\n🚨 Condição: ${evaluation.condition}\n🚨 Prioridade: ${evaluation.priority}\n\n⚠️ Não esqueça de encerrar a ocorrência ao retornar à base.`);
        }, 500);
    } catch (error) {
        alert('❌ Erro ao salvar avaliação: ' + error.message);
    }
});

// View saved occurrences
document.getElementById('view-saved-btn').addEventListener('click', () => {
    displaySavedOccurrences();
    document.getElementById('saved-modal').classList.remove('hidden');
});

// Close modal
document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('saved-modal').classList.add('hidden');
});

// Close edit modal
document.getElementById('close-edit-modal').addEventListener('click', () => {
    console.log('Fechando modal de edição');
    document.getElementById('edit-modal').classList.add('hidden');
});

document.getElementById('cancel-edit-btn').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Botão cancelar clicado');
    document.getElementById('edit-modal').classList.add('hidden');
});

// Display saved occurrences
function displaySavedOccurrences() {
    const occurrences = StorageManager.getAllOccurrences();
    const container = document.getElementById('saved-list');
    
    if (occurrences.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <p><strong>Nenhuma ocorrência salva</strong></p>
                <p>As ocorrências que você salvar aparecerão aqui.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = occurrences.reverse().map(occ => {
        const tipoOcorrencia = occ.evaluation ? occ.evaluation.tipoOcorrencia : 'Não avaliado';
        const prioridade = occ.evaluation ? occ.evaluation.priority : 'Aguardando avaliação';
        
        return `
        <div class="saved-item">
            <div class="saved-item-header">
                <div class="saved-item-title">
                    📄 Talão: ${occ.formData.talao}
                    <span class="status-badge ${occ.status}">${occ.status === 'em-andamento' ? 'EM ANDAMENTO' : 'ENCERRADO'}</span>
                </div>
                <div class="saved-item-date">
                    <i class="fas fa-clock"></i> ${formatDateTime(occ.timestamp)}
                </div>
            </div>
            
            <div class="saved-item-info">
                <p><strong>👤 Vítima:</strong> ${occ.formData.nomeVitima}</p>
                <p><strong>🆔 Documento:</strong> ${occ.formData.documentoVitima}</p>
                <p><strong>🚑 Viatura:</strong> ${occ.formData.viatura}</p>
                <p><strong>📍 Local:</strong> ${occ.formData.local}</p>
            </div>
            
            <div class="saved-item-info-grid">
                <div class="info-box">
                    <div class="info-box-label">KM Inicial</div>
                    <div class="info-box-value">${occ.formData.kmInicial}</div>
                </div>
                <div class="info-box">
                    <div class="info-box-label">KM Local</div>
                    <div class="info-box-value">${occ.formData.kmLocal}</div>
                </div>
                <div class="info-box">
                    <div class="info-box-label">KM Base</div>
                    <div class="info-box-value" style="color: ${occ.kmBase ? 'var(--success)' : '#dc3545'};">
                        ${occ.kmBase || '---'}
                    </div>
                </div>
            </div>
            
            <div class="status-indicator">
                <span class="status-dot ${occ.status}"></span>
                <span><strong>Tipo:</strong> ${tipoOcorrencia} | <strong>Prioridade:</strong> ${prioridade}</span>
            </div>
            
            <div class="saved-item-actions">
                <button class="btn btn-small btn-success" onclick="viewOccurrence('${occ.id}')">
                    <i class="fas fa-eye"></i> Visualizar
                </button>
                <button class="btn btn-small" onclick="loadOccurrence('${occ.id}')" ${occ.status === 'encerrado' ? 'disabled' : ''}>
                    <i class="fas fa-edit"></i> Continuar Editando
                </button>
                <button class="btn btn-small btn-warning" onclick="closeOccurrence('${occ.id}')" ${occ.status === 'encerrado' ? 'disabled' : ''}>
                    <i class="fas fa-flag-checkered"></i> Encerrar
                </button>
                <button class="btn btn-small btn-danger" onclick="deleteOccurrence('${occ.id}')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </div>
        </div>
    `}).join('');
}

// Load occurrence data into form (NOVA FUNÇÃO)
window.loadOccurrence = function(id) {
    const occ = StorageManager.getOccurrenceById(id);
    if (!occ) return;
    
    // Preencher dados da ocorrência
    document.getElementById('talao').value = occ.formData.talao || '';
    document.getElementById('viatura').value = occ.formData.viatura || '';
    document.getElementById('socorrista').value = occ.formData.socorrista || '';
    document.getElementById('km-inicial').value = occ.formData.kmInicial || '';
    document.getElementById('km-local').value = occ.formData.kmLocal || '';
    document.getElementById('local').value = occ.formData.local || '';
    document.getElementById('historico').value = occ.formData.historico || '';
    
    // Preencher dados da vítima
    document.getElementById('nome-vitima').value = occ.formData.nomeVitima || '';
    document.getElementById('documento-vitima').value = occ.formData.documentoVitima || '';
    document.getElementById('idade-vitima').value = occ.formData.idadeVitima || '';
    document.getElementById('endereco-vitima').value = occ.formData.enderecoVitima || '';
    document.getElementById('telefone-vitima').value = occ.formData.telefoneVitima || '';
    document.getElementById('contato-emergencia').value = occ.formData.contatoEmergencia || '';
    
    // Se houver avaliação, preencher sintomas
    if (occ.evaluation && occ.evaluation.symptoms) {
        const symptoms = occ.evaluation.symptoms;
        const tipo = occ.evaluation.tipoOcorrencia;
        
        // Ativar a aba correta
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
        
        if (tipo === 'AVC') {
            document.querySelector('[data-tab="avc"]').classList.add('active');
            document.getElementById('avc-content').classList.remove('hidden');
            
            // Preencher sintomas AVC
            if (symptoms.sorriso) {
                const radio = document.querySelector(`input[name="sorriso"][value="${symptoms.sorriso}"]`);
                if (radio) {
                    radio.checked = true;
                    radio.closest('.symptom-option').classList.add('selected');
                }
            }
            if (symptoms.braco) {
                const radio = document.querySelector(`input[name="braco"][value="${symptoms.braco}"]`);
                if (radio) {
                    radio.checked = true;
                    radio.closest('.symptom-option').classList.add('selected');
                }
            }
            if (symptoms.fala) {
                const radio = document.querySelector(`input[name="fala"][value="${symptoms.fala}"]`);
                if (radio) {
                    radio.checked = true;
                    radio.closest('.symptom-option').classList.add('selected');
                }
            }
            if (symptoms.outros) {
                symptoms.outros.forEach(value => {
                    const checkbox = document.querySelector(`input[name="outros-avc"][value="${value}"]`);
                    if (checkbox) {
                        checkbox.checked = true;
                        checkbox.closest('.symptom-option').classList.add('selected');
                    }
                });
            }
        } else if (tipo === 'IAM') {
            document.querySelector('[data-tab="iam"]').classList.add('active');
            document.getElementById('iam-content').classList.remove('hidden');
            
            // Preencher sintomas IAM
            if (symptoms.dorPeito) {
                const radio = document.querySelector(`input[name="dor-peito"][value="${symptoms.dorPeito}"]`);
                if (radio) {
                    radio.checked = true;
                    radio.closest('.symptom-option').classList.add('selected');
                }
            }
            if (symptoms.irradiacao) {
                symptoms.irradiacao.forEach(value => {
                    const checkbox = document.querySelector(`input[name="irradiacao"][value="${value}"]`);
                    if (checkbox) {
                        checkbox.checked = true;
                        checkbox.closest('.symptom-option').classList.add('selected');
                    }
                });
            }
            if (symptoms.outros) {
                symptoms.outros.forEach(value => {
                    const checkbox = document.querySelector(`input[name="outros-iam"][value="${value}"]`);
                    if (checkbox) {
                        checkbox.checked = true;
                        checkbox.closest('.symptom-option').classList.add('selected');
                    }
                });
            }
        }
        
        // Mostrar resultado se já foi avaliado
        document.getElementById('condition-value').textContent = occ.evaluation.condition;
        document.getElementById('priority-value').textContent = occ.evaluation.priority;
        document.getElementById('time-value').textContent = occ.evaluation.time;
        document.getElementById('actions-value').textContent = occ.evaluation.actions;
        document.getElementById('result-content').classList.remove('hidden');
    }
    
    // Fechar modal e rolar para o topo
    document.getElementById('saved-modal').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Armazenar ID para atualizar em vez de criar novo
    window.currentEditingId = id;
    
    alert(`📋 Ocorrência carregada!\n\nTalão: ${occ.formData.talao}\nVítima: ${occ.formData.nomeVitima}\n\nVocê pode continuar editando e avaliar novamente se necessário.`);
};

// View occurrence details
window.viewOccurrence = function(id) {
    const occ = StorageManager.getOccurrenceById(id);
    if (!occ) return;
    
    const reportText = generateReportText(occ.formData, occ.evaluation);
    
    // Criar modal customizado para melhor visualização
    const modalDiv = document.createElement('div');
    modalDiv.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 20px;';
    modalDiv.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 12px; max-width: 800px; max-height: 90vh; overflow-y: auto;">
            <pre style="white-space: pre-wrap; font-family: monospace; font-size: 14px; line-height: 1.6;">${reportText}</pre>
            <button onclick="this.closest('div').parentElement.remove()" style="margin-top: 20px; padding: 10px 20px; background: #0066cc; color: white; border: none; border-radius: 8px; cursor: pointer; width: 100%;">
                Fechar
            </button>
        </div>
    `;
    document.body.appendChild(modalDiv);
    
    modalDiv.addEventListener('click', (e) => {
        if (e.target === modalDiv) {
            modalDiv.remove();
        }
    });
};

// Close occurrence (renomeado de editOccurrence)
window.closeOccurrence = function(id) {
    window.currentEditId = id;
    const occ = StorageManager.getOccurrenceById(id);
    
    if (!occ) return;
    
    // Preencher informações no modal
    document.getElementById('modal-talao').textContent = occ.formData.talao;
    document.getElementById('modal-vitima').textContent = occ.formData.nomeVitima;
    document.getElementById('modal-tipo').textContent = occ.evaluation ? occ.evaluation.tipoOcorrencia : 'Não avaliado';
    
    document.getElementById('edit-km-base').value = '';
    document.getElementById('edit-observacoes').value = '';
    
    document.getElementById('saved-modal').classList.add('hidden');
    document.getElementById('edit-modal').classList.remove('hidden');
};

// Save edit (modificado)
document.getElementById('save-edit-btn').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Botão encerrar clicado');
    
    const kmBase = document.getElementById('edit-km-base').value;
    const observacoes = document.getElementById('edit-observacoes').value;
    
    console.log('KM Base:', kmBase);
    console.log('Observações:', observacoes);
    
    if (!kmBase || kmBase.trim() === '') {
        alert('⚠️ Por favor, informe o KM Base para encerrar a ocorrência.');
        return;
    }
    
    try {
        const updated = StorageManager.closeOccurrence(window.currentEditId, kmBase, observacoes);
        console.log('Ocorrência atualizada:', updated);
        
        alert('✅ Ocorrência encerrada com sucesso!\n\nTodos os dados foram salvos.');
        
        document.getElementById('edit-modal').classList.add('hidden');
        displaySavedOccurrences();
        document.getElementById('saved-modal').classList.remove('hidden');
    } catch (error) {
        console.error('Erro ao encerrar:', error);
        alert('❌ Erro ao encerrar ocorrência: ' + error.message);
    }
});

// Delete occurrence
window.deleteOccurrence = function(id) {
    if (confirm('⚠️ Tem certeza que deseja excluir esta ocorrência?\n\nEsta ação não pode ser desfeita.')) {
        StorageManager.deleteOccurrence(id);
        displaySavedOccurrences();
        alert('✅ Ocorrência excluída com sucesso!');
    }
};

// Função auxiliar para resetar formulário
function resetForm() {
    document.querySelectorAll('input, textarea').forEach(field => {
        if (field.type === 'checkbox' || field.type === 'radio') {
            field.checked = false;
            field.closest('.symptom-option')?.classList.remove('selected');
        } else if (field.id !== 'km-base') {
            field.value = '';
        }
    });
    
    document.getElementById('result-content').classList.add('hidden');
    
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector('[data-tab="avc"]').classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
    document.getElementById('avc-content').classList.remove('hidden');
    
    window.currentReport = null;
    window.currentEditingId = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Reset button (modificado)
document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Deseja realmente limpar todos os campos?\n\nOs dados não salvos serão perdidos.')) {
        resetForm();
    }
});

// Export to PDF functionality
document.getElementById('export-pdf').addEventListener('click', () => {
    if (!window.currentReport) {
        alert('❌ Nenhum relatório para exportar.');
        return;
    }
    
    const reportText = generateReportText(
        window.currentReport.formData,
        window.currentReport.evaluation
    );
    
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `Triagem_${window.currentReport.formData.talao}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ Relatório exportado com sucesso!\n\nNota: Para gerar PDF, você pode usar ferramentas online de conversão TXT para PDF ou imprimir este arquivo como PDF.');
});

// Symptom option styling
document.querySelectorAll('.symptom-option').forEach(option => {
    option.addEventListener('click', function() {
        const input = this.querySelector('input');
        
        if (input.type === 'radio') {
            const groupName = input.name;
            document.querySelectorAll(`input[name="${groupName}"]`).forEach(radio => {
                radio.closest('.symptom-option').classList.remove('selected');
            });
        }
        
        if (input.type === 'checkbox') {
            this.classList.toggle('selected');
        } else {
            this.classList.add('selected');
        }
    });
});

// Close modals on outside click (modificado)
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        // Só fecha se clicar no fundo, não nos botões ou conteúdo
        if (e.target === modal) {
            console.log('Clicou fora do modal');
            modal.classList.add('hidden');
        }
    });
});

// Prevenir propagação de cliques dentro do modal-content
document.querySelectorAll('.modal-content').forEach(content => {
    content.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

console.log('✅ Sistema de Triagem de Emergência carregado com sucesso!');

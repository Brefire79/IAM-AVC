// Sistema de Armazenamento Local
const StorageManager = {
    STORAGE_KEY: 'cbesp_ocorrencias',
    
    // Salvar ocorrência inicial (sem avaliação)
    saveInitialOccurrence(formData) {
        const occurrences = this.getAllOccurrences();
        const newOccurrence = {
            id: this.generateId(),
            timestamp: new Date().toISOString(),
            status: 'em-andamento',
            formData: formData,
            evaluation: null,
            kmBase: null,
            observacoesFinais: null
        };
        
        occurrences.push(newOccurrence);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(occurrences));
        
        return newOccurrence;
    },
    
    // Salvar ocorrência completa (com avaliação)
    saveCompleteOccurrence(data) {
        const occurrences = this.getAllOccurrences();
        const newOccurrence = {
            id: this.generateId(),
            timestamp: new Date().toISOString(),
            status: 'em-andamento',
            ...data
        };
        
        occurrences.push(newOccurrence);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(occurrences));
        
        return newOccurrence;
    },
    
    // Obter todas as ocorrências
    getAllOccurrences() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },
    
    // Obter ocorrência por ID
    getOccurrenceById(id) {
        const occurrences = this.getAllOccurrences();
        return occurrences.find(occ => occ.id === id);
    },
    
    // Atualizar ocorrência
    updateOccurrence(id, updates) {
        const occurrences = this.getAllOccurrences();
        const index = occurrences.findIndex(occ => occ.id === id);
        
        if (index !== -1) {
            occurrences[index] = {
                ...occurrences[index],
                ...updates,
                lastModified: new Date().toISOString()
            };
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(occurrences));
            return occurrences[index];
        }
        
        return null;
    },
    
    // Encerrar ocorrência
    closeOccurrence(id, kmBase, observacoes) {
        if (!kmBase || kmBase.trim() === '') {
            throw new Error('KM Base é obrigatório para encerrar a ocorrência');
        }
        
        return this.updateOccurrence(id, {
            kmBase: kmBase,
            observacoesFinais: observacoes,
            status: 'encerrado',
            dataEncerramento: new Date().toISOString()
        });
    },
    
    // Deletar ocorrência
    deleteOccurrence(id) {
        const occurrences = this.getAllOccurrences();
        const filtered = occurrences.filter(occ => occ.id !== id);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
    },
    
    // Gerar ID único
    generateId() {
        return 'OCC-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    },
    
    // Exportar dados
    exportData() {
        const occurrences = this.getAllOccurrences();
        return JSON.stringify(occurrences, null, 2);
    },
    
    // Importar dados
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Erro ao importar dados:', error);
            return false;
        }
    },
    
    // Limpar todos os dados
    clearAll() {
        if (confirm('Tem certeza que deseja apagar TODAS as ocorrências? Esta ação não pode ser desfeita.')) {
            localStorage.removeItem(this.STORAGE_KEY);
            return true;
        }
        return false;
    }
};

// Tornar disponível globalmente
window.StorageManager = StorageManager;

import { useState } from "react";

import './style.css';

export default function QuadroTarefas(){

    // 1. Criar a variável de estado com objeto
    const [tarefas, setTarefas] = useState([
        { id: '1', texto: 'Prototipar componente - login', status: 'a fazer' },
        { id: '2', texto: 'Criar repositório no GitHub', status: 'a fazer' },
        { id: '3', texto: 'Modelar o Banco de Dados', status: 'concluido' },
        { id: '4', texto: 'Diagramar classes da API', status: 'fazendo' },
        { id: '5', texto: 'Implementar autenticação com JWT', status: 'a fazer' },
        { id: '6', texto: 'Configurar rotas no React Router', status: 'fazendo' },
        { id: '7', texto: 'Criar endpoints de cadastro de usuários', status: 'a fazer' },
        { id: '8', texto: 'Validar formulários de entrada', status: 'a fazer' },
        { id: '9', texto: 'Configurar variáveis de ambiente (.env)', status: 'concluido' },
        { id: '10', texto: 'Escrever testes unitários dos serviços', status: 'fazendo' },
    ]);

    // 2. Quando o usuário COMEÇA a arrastar o cartão.
    // É o ponto de partida de toda a interação de arrastar e soltar (Drag and Drop)
    // nativa do navegador.
    const handleDragStart = (e, idTarefa) => {
        // Armazena o ID da tarefa que está sendo arrastada
        // e - É o objeto de evento sintético do React,
        // que envolve o evento nativo DragEvent do navegador.
        // dataTransfer - É uma propriedade nativa da API de Drag and Drop do HTML5
        // Pense nele como uma área de transferência temporária
        // (clipboard) exclusiva daquela operação de arraste.
        e.dataTransfer.setData('idTarefa', idTarefa);
    };

    // 3. Permite que a área receba o item (sem isso o drop não funciona)
    const handleDragOver = (e) => {
        e.preventDefault();
    }

    // 4. Quando o usuario SOLTAR o cartão na nova coluna
    const handleDrop = (e, novaStatus) => {
        const idTarefa = e.dataTransfer.getData('idTarefa');

        // Atualizando o status da tarefa arrastada para a coluna
        // onde foi solta
        setTarefas(tarefasAtuais =>
            tarefasAtuais.map(tarefa =>{
                if(tarefa.id === idTarefa) {
                    return {...tarefa, status: novaStatus};
                }
                return tarefa;
            })
        );
    };

    // Função auxiliar para reiderizar as tarefas por status
    // a fazer, fazendo, concluido
    const reiderizarTarefas = (statusColuna) => {
        return tarefas
            .filter(tarefa => tarefa.status === statusColuna)
            .map(tarefa => (
                <div key={tarefa.id}
                    className = 'cartao'
                    draggable = 'true'
                    onDragStart={(e) => handleDragStart(e, tarefa.id)}
                >
                    {tarefa.texto}
                </div>
            ));
    };

    return(

        <div className="quadro-container">
            {/* Coluna: A fazer */}
            <div className="coluna" 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'a fazer')}
            >
                <h2>A FAZER</h2>
                {reiderizarTarefas('a fazer')}
            </div>

            {/* Coluna: Concluido */}
            <div className="coluna" 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'concluido')}
            >
                <h2>CONCLUÍDO</h2>
                {reiderizarTarefas('concluido')}
            </div>
            
            {/* Coluna: Fazendo */}
            <div className="coluna" 
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, 'fazendo')}
            >
                <h2>Fazendo</h2>
                {reiderizarTarefas('fazendo')}
            </div>
        </div>

    );

}
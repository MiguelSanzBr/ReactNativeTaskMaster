# Bem-vindo ao meu App de Lista de Tarefas 👋

![Screenshot do App](screenshot.png) 

## 🚀 Começando

### Pré-requisitos
- Node.js instalado
- npm ou yarn

### Instalação
1. Clone o repositório
2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```bash
npm start
```

## 🧩 Arquitetura dos Componentes

**index.tsx (Tela Principal)**
- Gerencia a lista de tarefas com `useState<Task[]>`
- Controla o estado do campo de entrada
- Funções principais:
   - `addTask`: Adiciona novas tarefas (ignora entradas vazias)
   - `toggleTask`: Alterna o status de conclusão da tarefa
- Renderiza:
   - `<TaskTitle />` — Título da lista
   - `<TaskInput />` — Campo de entrada para tarefas
   - `<TaskButton />` — Botão para adicionar tarefa
   - `<TaskLabel />` — Lista de tarefas com opção de marcar como concluída

**TaskTitle.tsx**
- Exibe o título da lista com estilos personalizados
- Aceita texto e estilos customizados

**TaskInput.tsx**
- Campo de texto controlado para novas tarefas
- Gerencia eventos de alteração e envio

**TaskButton.tsx**
- Botão estilizado
- Dispara a adição de tarefas

**TaskLabel.tsx**
- Exibe a lista de tarefas recebida via props
- Subcomponentes:
   - `<TaskCheckbox />` — Gerencia o estado visual do checkbox
   - `<TaskText />` — Exibe o texto da tarefa (com tachado se concluída)
- Funcionalidades:
   - Cada tarefa é um `TouchableOpacity` que alterna o status de conclusão
   - Tarefas concluídas possuem indicação visual

## 📝 Funcionalidades

✔️ Adicionar novas tarefas  
✔️ Marcar tarefas como concluídas  
✔️ Interface limpa com feedback visual  
✔️ Arquitetura baseada em componentes  

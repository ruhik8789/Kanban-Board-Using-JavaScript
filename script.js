document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.task-card');
    const containers = document.querySelectorAll('.tasks-container');
    const input = document.querySelector('#taskInput');
    const addButton = document.querySelector('#addBtn');

    cards.forEach(card => {
        card.addEventListener('dragstart', (e) => {
            card.classList.add('dragging');
            e.dataTransfer.setData('text/plain', card.id);
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
        });
    });

    containers.forEach(container => {
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        container.addEventListener('dragenter', (e) => {
            e.preventDefault();
            container.classList.add('drag-over');
        });

        container.addEventListener('dragleave', () => {
            container.classList.remove('drag-over');
        });

        container.addEventListener('drop', (e) => {
            e.preventDefault();
            container.classList.remove('drag-over');

            const cardId = e.dataTransfer.getData('text/plain');
            const draggedCard = document.getElementById(cardId);

            if(draggedCard) {
                container.appendChild(draggedCard);
            }
        })
    });

    addButton.addEventListener('click', (e) => {
        const task = input.value;
        const todoDiv = document.querySelector('#todo .tasks-container');

        const taskCard = document.createElement('div');
        taskCard.classList.add('task-card');
        taskCard.draggable = true;
        taskCard.id = `task-${Date.now()}`;
        taskCard.innerHTML = task;

        todoDiv.appendChild(taskCard);
        input.value = '';

        taskCard.addEventListener('dragstart', (e) => {
            taskCard.classList.add('dragging');
            e.dataTransfer.setData('text/plain', taskCard.id);
        });

        taskCard.addEventListener('dragend', () => {
            taskCard.classList.remove('dragging');
        })
    })
})
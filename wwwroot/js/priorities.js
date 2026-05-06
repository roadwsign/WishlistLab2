const uri = '/api/Priorities';
let priorities = [];

function getPriorities() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayPriorities(data))
        .catch(error => console.error('Помилка отримання пріоритетів.', error));
}

function addPriority() {
    const addNameTextbox = document.getElementById('add-name');

    const priority = {
        name: addNameTextbox.value.trim()
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(priority)
    })
    .then(response => response.json())
    .then(() => {
        getPriorities();
        addNameTextbox.value = '';
    })
    .catch(error => console.error('Помилка додавання пріоритету.', error));
}

function deletePriority(id) {
    fetch(`${uri}/${id}`, {
        method: 'DELETE'
    })
    .then(() => getPriorities())
    .catch(error => console.error('Помилка видалення пріоритету.', error));
}

function displayEditForm(id) {
    const priority = priorities.find(p => p.id === id);
    
    document.getElementById('edit-id').value = priority.id;
    document.getElementById('edit-name').value = priority.name;
    document.getElementById('editPriority').style.display = 'block';
}

function updatePriority() {
    const priorityId = document.getElementById('edit-id').value;
    const priority = {
        id: parseInt(priorityId, 10),
        name: document.getElementById('edit-name').value.trim()
    };

    fetch(`${uri}/${priorityId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(priority)
    })
    .then(() => getPriorities())
    .catch(error => console.error('Помилка оновлення пріоритету.', error));

    closeInput();
    return false;
}

function closeInput() {
    document.getElementById('editPriority').style.display = 'none';
}

function _displayPriorities(data) {
    const tBody = document.getElementById('priorities');
    tBody.innerHTML = '';

    const button = document.createElement('button');

    data.forEach(priority => {
        let editButton = button.cloneNode(false);
        editButton.innerText = 'Редагувати';
        editButton.setAttribute('onclick', `displayEditForm(${priority.id})`);

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Видалити';
        deleteButton.setAttribute('onclick', `deletePriority(${priority.id})`);

        let tr = tBody.insertRow();
        
        let td1 = tr.insertCell(0);
        let textNode = document.createTextNode(priority.name);
        td1.appendChild(textNode);

        let td2 = tr.insertCell(1);
        td2.appendChild(editButton);
        td2.appendChild(document.createTextNode(' '));
        td2.appendChild(deleteButton);
    });

    priorities = data;
}

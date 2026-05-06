const uri = '/api/Stores';
let stores = [];

function getStores() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayStores(data))
        .catch(error => console.error('Помилка отримання магазинів.', error));
}

function addStore() {
    const addNameTextbox = document.getElementById('add-name');
    const addUrlTextbox = document.getElementById('add-url');

    const store = {
        name: addNameTextbox.value.trim(),
        websiteUrl: addUrlTextbox.value.trim() ? addUrlTextbox.value.trim() : null
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(store)
    })
    .then(response => response.json())
    .then(() => {
        getStores();
        addNameTextbox.value = '';
        addUrlTextbox.value = '';
    })
    .catch(error => console.error('Помилка додавання магазину.', error));
}

function deleteStore(id) {
    fetch(`${uri}/${id}`, {
        method: 'DELETE'
    })
    .then(() => getStores())
    .catch(error => console.error('Помилка видалення магазину.', error));
}

function displayEditForm(id) {
    const store = stores.find(s => s.id === id);
    
    document.getElementById('edit-id').value = store.id;
    document.getElementById('edit-name').value = store.name;
    document.getElementById('edit-url').value = store.websiteUrl || '';
    document.getElementById('editStore').style.display = 'block';
}

function updateStore() {
    const storeId = document.getElementById('edit-id').value;
    const store = {
        id: parseInt(storeId, 10),
        name: document.getElementById('edit-name').value.trim(),
        websiteUrl: document.getElementById('edit-url').value.trim() ? document.getElementById('edit-url').value.trim() : null
    };

    fetch(`${uri}/${storeId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(store)
    })
    .then(() => getStores())
    .catch(error => console.error('Помилка оновлення магазину.', error));

    closeInput();
    return false;
}

function closeInput() {
    document.getElementById('editStore').style.display = 'none';
}

function _displayStores(data) {
    const tBody = document.getElementById('stores');
    tBody.innerHTML = '';

    const button = document.createElement('button');

    data.forEach(store => {
        let editButton = button.cloneNode(false);
        editButton.innerText = 'Редагувати';
        editButton.setAttribute('onclick', `displayEditForm(${store.id})`);

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Видалити';
        deleteButton.setAttribute('onclick', `deleteStore(${store.id})`);

        let tr = tBody.insertRow();
        
        let td1 = tr.insertCell(0);
        let textNode = document.createTextNode(store.name);
        td1.appendChild(textNode);

        let td2 = tr.insertCell(1);
        let textUrl = document.createTextNode(store.websiteUrl || '-');
        td2.appendChild(textUrl);

        let td3 = tr.insertCell(2);
        td3.appendChild(editButton);
        td3.appendChild(document.createTextNode(' '));
        td3.appendChild(deleteButton);
    });

    stores = data;
}

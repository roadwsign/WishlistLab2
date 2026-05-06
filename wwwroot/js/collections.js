const uri = '/api/Collections';
let collections = [];

function getCollections() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayCollections(data))
        .catch(error => console.error('Помилка отримання колекцій.', error));
}

function addCollection() {
    const addNameTextbox = document.getElementById('add-name');
    const addDateTextbox = document.getElementById('add-date');

    const collection = {
        name: addNameTextbox.value.trim(),
        eventDate: addDateTextbox.value ? new Date(addDateTextbox.value).toISOString() : null
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(collection)
    })
    .then(response => response.json())
    .then(() => {
        getCollections();
        addNameTextbox.value = '';
        addDateTextbox.value = '';
    })
    .catch(error => console.error('Помилка додавання колекції.', error));
}

function deleteCollection(id) {
    fetch(`${uri}/${id}`, {
        method: 'DELETE'
    })
    .then(() => getCollections())
    .catch(error => console.error('Помилка видалення колекції.', error));
}

function displayEditForm(id) {
    const collection = collections.find(c => c.id === id);
    
    document.getElementById('edit-id').value = collection.id;
    document.getElementById('edit-name').value = collection.name;
    
    let eventDateVal = '';
    if (collection.eventDate) {
        const d = new Date(collection.eventDate);
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        eventDateVal = d.toISOString().slice(0, 10);
    }
    document.getElementById('edit-date').value = eventDateVal;
    
    document.getElementById('editCollection').style.display = 'block';
}

function updateCollection() {
    const collectionId = document.getElementById('edit-id').value;
    const editDateVal = document.getElementById('edit-date').value;

    const collection = {
        id: parseInt(collectionId, 10),
        name: document.getElementById('edit-name').value.trim(),
        eventDate: editDateVal ? new Date(editDateVal).toISOString() : null
    };

    fetch(`${uri}/${collectionId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(collection)
    })
    .then(() => getCollections())
    .catch(error => console.error('Помилка оновлення колекції.', error));

    closeInput();
    return false;
}

function closeInput() {
    document.getElementById('editCollection').style.display = 'none';
}

function _displayCollections(data) {
    const tBody = document.getElementById('collections');
    tBody.innerHTML = '';

    const button = document.createElement('button');

    data.forEach(collection => {
        let editButton = button.cloneNode(false);
        editButton.innerText = 'Редагувати';
        editButton.setAttribute('onclick', `displayEditForm(${collection.id})`);

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Видалити';
        deleteButton.setAttribute('onclick', `deleteCollection(${collection.id})`);

        let tr = tBody.insertRow();
        
        let td1 = tr.insertCell(0);
        let textNode = document.createTextNode(collection.name);
        td1.appendChild(textNode);

        let td2 = tr.insertCell(1);
        let dateText = collection.eventDate ? new Date(collection.eventDate).toLocaleDateString() : '-';
        td2.appendChild(document.createTextNode(dateText));

        let tdItems = tr.insertCell(2);
        const itemNames = (collection.collectionItems && collection.collectionItems.length > 0)
            ? collection.collectionItems.map(ci => ci.item ? ci.item.title : '-').join(', ')
            : '-';
        tdItems.appendChild(document.createTextNode(itemNames));

        let td3 = tr.insertCell(3);
        td3.appendChild(editButton);
        td3.appendChild(document.createTextNode(' '));
        td3.appendChild(deleteButton);
    });

    collections = data;
}

const uri = '/api/Items';
let items = [];
let categoriesList = [];
let storesList = [];
let prioritiesList = [];
let allCollectionsList = [];

async function loadDropdowns() {
    try {
        const [categoriesRes, storesRes, prioritiesRes, collectionsRes] = await Promise.all([
            fetch('/api/Categories'),
            fetch('/api/Stores'),
            fetch('/api/Priorities'),
            fetch('/api/Collections')
        ]);

        categoriesList = await categoriesRes.json();
        storesList = await storesRes.json();
        prioritiesList = await prioritiesRes.json();
        allCollectionsList = await collectionsRes.json();

        populateDropdown('add-category', categoriesList);
        populateDropdown('edit-category', categoriesList);

        populateDropdown('add-store', storesList);
        populateDropdown('edit-store', storesList);

        populateDropdown('add-priority', prioritiesList);
        populateDropdown('edit-priority', prioritiesList);
        populateDropdown('manage-collection-select', allCollectionsList);
    } catch (error) {
        console.error('Помилка завантаження даних для списків.', error);
    }
}

function populateDropdown(elementId, data) {
    const select = document.getElementById(elementId);
    const firstOption = select.options[0];
    select.innerHTML = '';
    select.appendChild(firstOption);

    data.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.text = item.name;
        select.appendChild(option);
    });
}

function getItems() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayItems(data))
        .catch(error => console.error('Помилка отримання бажаного.', error));
}

function addItem() {
    const title = document.getElementById('add-title').value.trim();
    const price = parseFloat(document.getElementById('add-price').value);
    const isPurchased = document.getElementById('add-is-purchased').checked;
    const purchaseDate = document.getElementById('add-purchase-date').value;
    const imageUrl = document.getElementById('add-image-url').value.trim();
    const categoryId = parseInt(document.getElementById('add-category').value, 10);
    const storeIdStr = document.getElementById('add-store').value;
    const storeId = storeIdStr ? parseInt(storeIdStr, 10) : null;
    const priorityId = parseInt(document.getElementById('add-priority').value, 10);

    const item = {
        title: title,
        price: price,
        isPurchased: isPurchased,
        purchaseDate: purchaseDate ? new Date(purchaseDate).toISOString() : null,
        imageUrl: imageUrl ? imageUrl : null,
        categoryId: categoryId,
        storeId: storeId,
        priorityId: priorityId
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(response => response.json())
        .then(() => {
            getItems();
            document.getElementById('add-title').value = '';
            document.getElementById('add-price').value = '';
            document.getElementById('add-is-purchased').checked = false;
            document.getElementById('add-purchase-date').value = '';
            document.getElementById('add-image-url').value = '';
            document.getElementById('add-category').value = '';
            document.getElementById('add-store').value = '';
            document.getElementById('add-priority').value = '';
        })
        .catch(error => console.error('Помилка додавання бажаного.', error));
}

function deleteItem(id) {
    fetch(`${uri}/${id}`, {
        method: 'DELETE'
    })
        .then(() => getItems())
        .catch(error => console.error('Помилка видалення бажаного.', error));
}

function displayEditForm(id) {
    const item = items.find(i => i.id === id);

    document.getElementById('edit-id').value = item.id;
    document.getElementById('edit-title').value = item.title;
    document.getElementById('edit-price').value = item.price;
    document.getElementById('edit-is-purchased').checked = item.isPurchased;

    let purchaseDateVal = '';
    if (item.purchaseDate) {
        const d = new Date(item.purchaseDate);
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        purchaseDateVal = d.toISOString().slice(0, 10);
    }
    document.getElementById('edit-purchase-date').value = purchaseDateVal;

    document.getElementById('edit-image-url').value = item.imageUrl || '';
    document.getElementById('edit-category').value = item.categoryId;
    document.getElementById('edit-store').value = item.storeId || '';
    document.getElementById('edit-priority').value = item.priorityId;

    document.getElementById('editItem').style.display = 'block';
}

function updateItem() {
    const itemId = document.getElementById('edit-id').value;
    const storeIdStr = document.getElementById('edit-store').value;

    const item = {
        id: parseInt(itemId, 10),
        title: document.getElementById('edit-title').value.trim(),
        price: parseFloat(document.getElementById('edit-price').value),
        isPurchased: document.getElementById('edit-is-purchased').checked,
        purchaseDate: document.getElementById('edit-purchase-date').value ? new Date(document.getElementById('edit-purchase-date').value).toISOString() : null,
        imageUrl: document.getElementById('edit-image-url').value.trim() ? document.getElementById('edit-image-url').value.trim() : null,
        categoryId: parseInt(document.getElementById('edit-category').value, 10),
        storeId: storeIdStr ? parseInt(storeIdStr, 10) : null,
        priorityId: parseInt(document.getElementById('edit-priority').value, 10)
    };

    fetch(`${uri}/${itemId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(() => getItems())
        .catch(error => console.error('Помилка оновлення бажаного.', error));

    closeInput();
    return false;
}

function closeInput() {
    document.getElementById('editItem').style.display = 'none';
}

function _displayItems(data) {
    const tBody = document.getElementById('itemsList');
    tBody.innerHTML = '';

    const button = document.createElement('button');

    data.forEach(item => {
        let editButton = button.cloneNode(false);
        editButton.innerText = 'Редагувати';
        editButton.setAttribute('onclick', `displayEditForm(${item.id})`);

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Видалити';
        deleteButton.setAttribute('onclick', `deleteItem(${item.id})`);

        let manageCollButton = button.cloneNode(false);
        manageCollButton.innerText = 'Колекції';
        manageCollButton.setAttribute('onclick', `displayManageCollections(${item.id})`);

        let tr = tBody.insertRow();

        tr.insertCell(0).innerText = item.title;
        tr.insertCell(1).innerText = item.price;
        tr.insertCell(2).innerText = item.isPurchased ? 'Так' : 'Ні';

        const categoryName = item.category ? item.category.name : (categoriesList.find(c => c.id === item.categoryId)?.name || '-');
        tr.insertCell(3).innerText = categoryName;

        const storeName = item.store ? item.store.name : (storesList.find(s => s.id === item.storeId)?.name || '-');
        tr.insertCell(4).innerText = storeName;

        const priorityName = item.priority ? item.priority.name : (prioritiesList.find(p => p.id === item.priorityId)?.name || '-');
        tr.insertCell(5).innerText = priorityName;

        const collNames = (item.collectionItems && item.collectionItems.length > 0) 
            ? item.collectionItems.map(ci => ci.collection ? ci.collection.name : '-').join(', ') 
            : '-';
        tr.insertCell(6).innerText = collNames;

        let tdAction = tr.insertCell(7);
        tdAction.appendChild(editButton);
        tdAction.appendChild(document.createTextNode(' '));
        tdAction.appendChild(deleteButton);
        tdAction.appendChild(document.createTextNode(' '));
        tdAction.appendChild(manageCollButton);
    });

    items = data;
}

function displayManageCollections(id) {
    const item = items.find(i => i.id === id);
    document.getElementById('manage-item-title').innerText = item.title;
    document.getElementById('manage-item-id').value = item.id;
    
    const list = document.getElementById('current-collections-list');
    list.innerHTML = '';
    
    if (item.collectionItems && item.collectionItems.length > 0) {
        item.collectionItems.forEach(ci => {
            const li = document.createElement('li');
            li.innerText = (ci.collection ? ci.collection.name : 'Колекція') + ' ';
            
            const remBtn = document.createElement('button');
            remBtn.innerText = 'Видалити';
            remBtn.onclick = function() { removeCollectionItem(ci.collectionId, item.id); };
            li.appendChild(remBtn);
            
            list.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.innerText = 'Немає колекцій';
        list.appendChild(li);
    }
    
    document.getElementById('manageCollections').style.display = 'block';
}

function closeManageCollections() {
    document.getElementById('manageCollections').style.display = 'none';
}

function addItemToCollection() {
    const itemId = parseInt(document.getElementById('manage-item-id').value, 10);
    const collectionId = parseInt(document.getElementById('manage-collection-select').value, 10);
    
    if (isNaN(collectionId)) {
        console.warn("Please select a valid collection");
        return;
    }
    
    const collItem = {
        collectionId: collectionId,
        itemId: itemId
    };
    
    fetch('/api/CollectionItems', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(collItem)
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed or already exists');
        return response.json();
    })
    .then(() => {
        // Refresh items and update UI
        fetch(uri)
            .then(res => res.json())
            .then(data => {
                _displayItems(data);
                displayManageCollections(itemId);
            });
    })
    .catch(error => console.error('Помилка додавання до колекції.', error));
}

function removeCollectionItem(collectionId, itemId) {
    fetch(`/api/CollectionItems/${collectionId}/${itemId}`, {
        method: 'DELETE'
    })
    .then(() => {
        fetch(uri)
            .then(res => res.json())
            .then(data => {
                _displayItems(data);
                displayManageCollections(itemId);
            });
    })
    .catch(error => console.error('Помилка видалення з колекції.', error));
}
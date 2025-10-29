const search = document.getElementById('inputBuscar');
const button = document.getElementById('btnBuscar');
const container = document.getElementById('contenedor');

button.addEventListener('click', async () => {
    const term = search.value;

    const response = await fetch(`https://images-api.nasa.gov/search?q=${term}`);
    const data = await response.json();

    console.log('Datos recibidos:', data);

    container.innerHTML = '';

    const items = data.collection.items;

    items.forEach(item => {
        const { title, description, date_created } = item.data[0];
        const imageUrl = item.links ? item.links[0].href : '';

        const col = document.createElement('div');
        col.classList.add('col-6', 'col-sm-4', 'col-md-3', 'mb-4');

        const card = document.createElement('div');
        card.classList.add('card', 'mb-4', 'h-100');
        card.style.width = '18rem';

        card.innerHTML = `
            <img src="${imageUrl}" class="card-img-top" alt="${title}">
            <div class="card-body">
                <h5 class="card-title">${title}</h5>
                <p class="card-text">${description}</p>
                <p class="card-text"><small class="text-muted">${new Date(date_created).toLocaleDateString()}</small></p>
            </div>
        `;

        col.appendChild(card);
        container.appendChild(col);
    });
});

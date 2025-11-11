// Get All characters
async function getAllCharacters() {
    try {
        const url = "https://rickandmortyapi.com/api/character"
        const cards = document.getElementById('cards');
        // Fetch request to get characters
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('HTTP error, status:', response.status)
                }
                return response.json()
            })
            .then(data => {
                console.log(data)
                // Fill div "cards"
                data.results.forEach(result => {
                    // Create card
                    const card = document.createElement('div')
                    card.className = 'card'
                    card.innerHTML = `
                        <img src=${result.image}>
                        <h3>${result.name}</h3>
                        <p>${result.status}</p>
                    `;
                    // Append new car
                    cards.appendChild(card)
                });
            })
    } catch (error) {
        console.error('Fetch error:', error)
    }
}

// Call the function
getAllCharacters()
// Recipe Data
const recipes = [
    {
        name: "Pancakes",
        category: "Breakfast",
        ingredients: ["flour", "milk", "egg"],
        instructions: "Mix ingredients and cook on pan."
    },
    {
        name: "Biryani",
        category: "Lunch",
        ingredients: ["rice", "chicken"],
        instructions: "Cook rice and chicken with spices."
    }
];

let favorites = [];

// SEARCH FUNCTION
function searchRecipes() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const results = document.getElementById("results");

    if (input === "") {
        alert("Please enter something!");
        return;
    }

    results.innerHTML = "";

    const filtered = recipes.filter(r =>
        r.ingredients.includes(input)
    );

    if (filtered.length === 0) {
        results.innerHTML = "No recipes found";
        return;
    }

    filtered.forEach(recipe => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${recipe.name}</h3>
            <p>${recipe.category}</p>
            <button onclick="addToFavorites('${recipe.name}')">Add to Favorites</button>
        `;

        results.appendChild(div);
    });
}

// ADD TO FAVORITES
function addToFavorites(name) {
    const recipe = recipes.find(r => r.name === name);

    if (favorites.some(f => f.name === name)) {
        alert("Already added!");
        return;
    }

    favorites.push(recipe);
    displayFavorites();
}

// SHOW FAVORITES
function displayFavorites() {
    const favDiv = document.getElementById("favorites");
    favDiv.innerHTML = "";

    favorites.forEach(recipe => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h4>${recipe.name}</h4>
            <button onclick="removeFavorite('${recipe.name}')">Remove</button>
        `;

        favDiv.appendChild(div);
    });
}

// REMOVE FAVORITE
function removeFavorite(name) {
    favorites = favorites.filter(r => r.name !== name);
    displayFavorites();
}
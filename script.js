document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchBtn');
    const exploreButtons = document.querySelectorAll('.region-card .explore-btn');

    // Function to handle redirection for a general search (by name)
    function redirectToRecipeSearch(query) {
        if (query) {
            // Use 's' for a name search
            window.location.href = `recipes.html?s=${encodeURIComponent(query)}`;
        }
    }

    // Function to handle redirection for a cuisine/category search
    function redirectToCuisineSearch(cuisine) {
        if (cuisine) {
            // Use 'q' for a cuisine category search
            window.location.href = `recipes.html?q=${encodeURIComponent(cuisine)}`;
        }
    }

    // Handles the main search input
    function handleSearch() {
        const query = searchInput.value.trim();
        if (query !== "") {
            redirectToRecipeSearch(query);
        }
    }

    // Attach event listeners for the main search
    if (searchButton) {
        searchButton.addEventListener('click', handleSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }

    // Attach event listeners for the "Explore" buttons in the cuisine section
    if (exploreButtons) {
        exploreButtons.forEach(button => {
            button.addEventListener('click', function(event) {
                // Prevent the parent <a> tag from navigating immediately
                event.preventDefault(); 
                
                const regionCard = this.closest('.region-card');
                if (regionCard) {
                    // Get the cuisine category from the data-cuisine attribute
                    const cuisineCategory = regionCard.dataset.cuisine;
                    if (cuisineCategory) {
                        redirectToCuisineSearch(cuisineCategory);
                    }
                }
            });
        });
    }
    const apiURL = `https://www.themealdb.com/api/json/v1/1/search.php?s=`;
    const query = ""; // leave empty to fetch all

    fetch(apiURL + query)
        .then(res => res.json())
        .then(data => {
            const meals = data.meals.slice(0, 6); // Limit to 6 meals
            const carouselInner = document.getElementById("carouselContent");
            carouselInner.innerHTML = "";

            for (let i = 0; i < meals.length; i += 3) {
                const active = i === 0 ? "active" : "";
                const slide = document.createElement("div");
                slide.className = `carousel-item ${active}`;
                const row = document.createElement("div");
                row.className = "row g-4";

                meals.slice(i, i + 3).forEach(meal => {
                    const card = document.createElement("div");
                    card.className = "col-md-4";
                    card.innerHTML = `
                        <div class="card recipe-card">
                            <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                            <div class="card-body">
                                <h5 class="card-title">${meal.strMeal}</h5>
                                <p class="card-text">${meal.strInstructions.slice(0, 80)}...</p>
                            </div>
                            <div class="card-footer bg-white border-0">
                                <button class="btn btn-primary w-100" onclick="showRecipeDetails('${meal.idMeal}')">View Recipe</button>
                            </div>
                        </div>
                    `;
                    row.appendChild(card);
                });

                slide.appendChild(row);
                carouselInner.appendChild(slide);
            }
        });

    function showRecipeDetails(mealID) {
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
            .then(res => res.json())
            .then(data => {
                const meal = data.meals[0];
                document.getElementById("recipeDetails").style.display = "block";
                document.getElementById("detailTitle").textContent = meal.strMeal;
                document.getElementById("detailImage").src = meal.strMealThumb;
                document.getElementById("detailImage").alt = meal.strMeal;
                document.getElementById("detailInstructions").textContent = meal.strInstructions;
                window.scrollTo({
                    top: document.getElementById("recipeDetails").offsetTop - 50,
                    behavior: "smooth"
                });
            });
    }
});

const apiURL = `https://www.themealdb.com/api/json/v1/1/search.php?s=`;

  fetch(apiURL)
    .then(res => res.json())
    .then(data => {
      const meals = data.meals.slice(0, 6);
      const carouselInner = document.getElementById("carouselContent");

      for (let i = 0; i < meals.length; i += 3) {
        const active = i === 0 ? "active" : "";
        const slide = document.createElement("div");
        slide.className = `carousel-item ${active}`;
        const row = document.createElement("div");
        row.className = "row g-4";

        meals.slice(i, i + 3).forEach(meal => {
          const card = document.createElement("div");
          card.className = "col-md-4";
          card.innerHTML = `
            <div class="card recipe-card">
              <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
              <div class="card-body">
                <h5 class="card-title">${meal.strMeal}</h5>
                <p class="card-text">${meal.strInstructions.slice(0, 80)}...</p>
              </div>
              <div class="card-footer bg-white border-0">
                <button class="btn btn-primary w-100" onclick="showRecipeDetails('${meal.idMeal}')">View Recipe</button>
              </div>
            </div>
          `;
          row.appendChild(card);
        });

        slide.appendChild(row);
        carouselInner.appendChild(slide);
      }
    });

  function showRecipeDetails(mealID) {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
      .then(res => res.json())
      .then(data => {
        const meal = data.meals[0];

        document.getElementById("recipeModalLabel").textContent = meal.strMeal;
        document.getElementById("modalImage").src = meal.strMealThumb;
        document.getElementById("modalImage").alt = meal.strMeal;
        document.getElementById("modalInstructions").textContent = meal.strInstructions;

        const ingredientList = document.getElementById("modalIngredients");
        ingredientList.innerHTML = "";

        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}`];
          const measure = meal[`strMeasure${i}`];
          if (ingredient && ingredient.trim() !== "") {
            const li = document.createElement("li");
            li.textContent = `${ingredient} - ${measure}`;
            ingredientList.appendChild(li);
          }
        }

        const recipeModal = new bootstrap.Modal(document.getElementById("recipeModal"));
        recipeModal.show();
      });
  }
document.addEventListener("DOMContentLoaded", async function (e) {
  let requests = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita");
  let response = await requests.json();

  console.log(response);

  response.drinks.forEach(drink => {
    let div = document.createElement("div");
    div.classList.add("col-3", "mt-2");

    div.innerHTML = `
      <div class="card" style="width: 18rem;">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${drink.strDrink}</h5>
          <p class="card-text">${drink.strCategory}</p>
        </div>
      </div>
    `;

    document.querySelector(".row").append(div);
  });
});

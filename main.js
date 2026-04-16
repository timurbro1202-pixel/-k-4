async function findPokemon() {
      let value = document.getElementById("input").value.toLowerCase();
      let result = document.getElementById("result");

      result.innerHTML = "Загрузка...";

      try {
        let res = await fetch("https://pokeapi.co/api/v2/pokemon/" + value);
        let data = await res.json();

        let types = data.types.map(t => t.type.name).join(", ");

        result.innerHTML = `
          <h3>${data.name}</h3>
          <img src="${data.sprites.front_default}">
          <p>Типы: ${types}</p>
        `;
      } catch (e) {
        result.innerHTML = "❌ Не найден";
      }
    }

    document.getElementById("input").addEventListener("keypress", function(e){
      if(e.key === "Enter"){
        findPokemon();
      }
    });
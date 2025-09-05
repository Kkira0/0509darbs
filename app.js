
      const btn = document.getElementById("btn");
      const statuss = document.getElementById("status");
      const setup = document.getElementById("setup");
      const punchline = document.getElementById("punchline");

      btn.addEventListener("click", loadJoke);
async function loadJoke() {
      try {
        setup.textContent = "";
        punchline.textContent = "";
        statuss.textContent = "Lādē...";
        
        const res = await fetch("https://v2.jokeapi.dev/joke/Programming?safe-mode");
        const data = await res.json();

        if (data.type === "single") {
          setup.textContent = data.joke;
          punchline.textContent = "";
        } else {
          setup.textContent = data.setup;
          punchline.textContent = data.delivery;
        }

        statuss.textContent = "Gatavs!";
      } catch (e) {
        statuss.textContent = "Kļūda: " + e.message;
        setup.textContent = "";
        punchline.textContent = "";
      }
    }
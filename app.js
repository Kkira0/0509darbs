async function loadJoke() {
      const status = document.getElementById("status");
      const setup = document.getElementById("setup");
      const punchline = document.getElementById("punchline");

      status.textContent = "Lādē...";

      try {
        const res = await fetch("https://v2.jokeapi.dev/joke/Programming?safe-mode");
        const data = await res.json();

        if (data.type === "single") {
          setup.textContent = data.joke;
          punchline.textContent = "";
        } else {
          setup.textContent = data.setup;
          punchline.textContent = data.delivery;
        }

        status.textContent = "Gatavs!";
      } catch (e) {
        status.textContent = "Kļūda: " + e.message;
        setup.textContent = "";
        punchline.textContent = "";
      }
    }
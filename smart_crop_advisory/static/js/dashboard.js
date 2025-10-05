document
  .getElementById("dashboardPredictForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      N: parseFloat(document.getElementById("N").value),
      P: parseFloat(document.getElementById("P").value),
      K: parseFloat(document.getElementById("K").value),
      temperature: parseFloat(document.getElementById("temperature").value),
      humidity: parseFloat(document.getElementById("humidity").value),
      ph: parseFloat(document.getElementById("ph").value),
      rainfall: parseFloat(document.getElementById("rainfall").value),
    };

    try {
      const res = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.crop) {
        document.getElementById(
          "dashboardOutput"
        ).innerText = `🌾 Recommended Crop: ${result.crop}`;
      } else {
        document.getElementById(
          "dashboardOutput"
        ).innerText = `❌ Error: ${result.error}`;
      }
    } catch (err) {
      document.getElementById("dashboardOutput").innerText = `❌ Error: ${err}`;
    }
  });

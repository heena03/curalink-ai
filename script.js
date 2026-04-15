async function askAI() {
  const query = document.getElementById("query").value;
  const resultDiv = document.getElementById("result");
  const loading = document.getElementById("loading");

  if (!query) {
    alert("Please enter a query");
    return;
  }

  loading.classList.remove("hidden");
  resultDiv.innerHTML = "";

  try {
    const response = await fetch("https://curalink-ai.onrender.com/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query })
    });

    const data = await response.json();

    if (!data.answer) {
      resultDiv.innerHTML = "⚠️ No response from AI";
    } else {
      resultDiv.innerHTML = data.answer.replace(/\n/g, "<br>");
    }

  } catch (error) {
    console.error(error);
    resultDiv.innerHTML = "❌ Error connecting to server";
  }

  loading.classList.add("hidden");
}
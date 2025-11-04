async function searchFlights() {
  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const date = document.getElementById("date").value;
  const nonStop = document.getElementById("nonstop").checked;
  const oneWay = document.getElementById("oneway").checked;

  const resultsBox = document.getElementById("results");
  resultsBox.innerHTML = "<p>Loading flights...</p>";

  if (!from || !to || !date) {
    resultsBox.innerHTML = "<p>Please fill all fields!</p>";
    return;
  }

  const API_KEY = "sBXSL2rfzN/zVpOegrJDRg==UNoOvlz684Kg2PU5";

  const url = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&dep_iata=${from}&arr_iata=${to}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.data || data.data.length === 0) {
      resultsBox.innerHTML = "<p>No flights found!</p>";
      return;
    }

    let flights = data.data;

    //  Non-stop Filter
    if (nonStop) {
      flights = flights.filter(f => f.stopover_duration === null);
    }

    resultsBox.innerHTML = "";

    flights.forEach(flight => {
      //  Mock Ticket Price (Random)
      const price = Math.floor(Math.random() * 300) + 200;

      const card = `
        <div class="flight-card">
          <h3>${flight.airline.name} (${flight.flight.iata})</h3>
          <p><strong>From:</strong> ${flight.departure.airport} (${flight.departure.iata})</p>
          <p><strong>To:</strong> ${flight.arrival.airport} (${flight.arrival.iata})</p>
          <p><strong>Departure:</strong> ${flight.departure.scheduled}</p>
          <p><strong>Arrival:</strong> ${flight.arrival.scheduled}</p>
          <p><strong>Status:</strong> ${flight.flight_status}</p>
          <p class="price">💲 Ticket Price: $${price}</p>
        </div>
      `;

      resultsBox.innerHTML += card;
    });

  } catch (error) {
    resultsBox.innerHTML = "<p>Error fetching flight data!</p>";
  }
}

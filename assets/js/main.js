function createGame(Player1, hour, Player2){
    return `
    <li>
        <img src = "../assets/images/icon-${Player1}.png" alt="Bandeira do ${Player1}">
        <strong>${hour}</strong>
       <img src = "../assets/images/icon-${Player2}.png" alt="Bandeira do ${Player2}">
    </li>
       `
}
function createCard(date, day, games){
    return `
    <div class="card">
        <h2>${date} <span>${day}</span></h2>
        <ul>
            ${games}
        </ul>
    </div>
    `;
}
document.getElementById("app").innerHTML = `
 <main id="cards">
${createCard("24/11", "Segunda-Feira", createGame("corinthians", "21:30", "palmeiras"))}
${createCard("27/11", "Quinta-Feira", createGame("atletico", "16:00", "bahia"))}
${createCard("29/11", "Sábado", createGame("santos", "12:30", "flamengo"))}
${createCard("01/12", "Segunda-Feira", createGame("inter", "08:30", "cruzeiro"))}
${createCard("01/12", "Terça-Feira", createGame("bota", "10:30", "sp"))}
${createCard("03/12", "Quinta-Feira", createGame("gremio", "08:30", "vasco"))}

 </main>`;
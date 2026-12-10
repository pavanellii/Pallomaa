const button = document.querySelector("#surpriseBtn");
const message = document.querySelector("#message");

const forecasts = [
  "Previsão: 98% de chance de você arrasar hoje. Os outros 2% são falta de café.",
  "Alerta: pessoa bonita foi detectada. Recomenda-se manter a humildade em níveis moderados.",
  "Seu dia tem tudo para dar certo. Se não der, a gente finge que era só um teste.",
  "Os astros mandaram avisar: hoje é proibido ser mais teimosa que a tecnologia.",
  "Previsão do tempo: céu aberto, boas notícias e zero paciência para gente chata.",
  "Missão de hoje: sorrir, fazer suas coisas e lembrar que você é braba. Fim do relatório."
];

button.addEventListener("click", () => {
  const pick = forecasts[Math.floor(Math.random() * forecasts.length)];
  message.textContent = pick;
  button.textContent = "Outra previsão, por favor";
});

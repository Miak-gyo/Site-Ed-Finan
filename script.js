// Simulador de temperatura (seção "Como funciona")
const demo = document.getElementById("demo");
const temp = document.getElementById("temp");
const modos = {
  warm: ["Retenção térmica ativada", "A trama guarda o calor natural do seu corpo e evita o choque do frio."],
  ok:   ["Zona de conforto", "O tecido mantém o equilíbrio: sem esquentar, sem esfriar."],
  cool: ["Resfriamento ativo ligado", "As fibras dissipam o calor e aceleram a evaporação do suor."]
};

function atualizarDemo() {
  const t = Number(temp.value);
  const modo = t <= 15 ? "warm" : t >= 27 ? "cool" : "ok";
  demo.dataset.mode = modo;
  document.getElementById("temp-out").textContent = t + " °C";
  document.getElementById("demo-title").textContent = modos[modo][0];
  document.getElementById("demo-msg").textContent = modos[modo][1];
}
temp.addEventListener("input", atualizarDemo);
atualizarDemo();

// Escolha de cor: muda a camiseta
const camiseta = document.getElementById("product-tee");
document.querySelectorAll("input[name=cor]").forEach(function (input) {
  input.addEventListener("change", function () {
    camiseta.style.setProperty("--tee", input.dataset.hex);
    document.getElementById("color-name").textContent = input.value;
  });
});

// Carrinho (simulado)
let itens = 0;
document.getElementById("buy").addEventListener("submit", function (e) {
  e.preventDefault();
  const status = document.getElementById("buy-status");
  const tamanho = document.querySelector("input[name=tam]:checked");
  const cor = document.querySelector("input[name=cor]:checked");
  status.classList.toggle("erro", !tamanho);
  if (!tamanho) {
    status.textContent = "Escolha um tamanho para continuar.";
    return;
  }
  itens += 1;
  document.getElementById("cart-count").textContent = itens;
  status.textContent = "Adicionado: Pro-Balance " + cor.value + ", tamanho " + tamanho.value + ".";
});
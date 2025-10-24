// Alternar entre seções
const buttons = document.querySelectorAll(".menu-btn");
const sections = document.querySelectorAll(".dashboard-section");
const tituloSecao = document.getElementById("titulo-secao");
const barra = document.getElementById("barra");

// Inicializa barra de progresso
setTimeout(() => { barra.style.width = "80%"; }, 300);

// Interatividade dos botões
buttons.forEach((btn) => { btn.addEventListener("click", () => { buttons.forEach((b) => b.classList.remove("active")); btn.classList.add("active");
  
  const sectionId = btn.getAttribute("data-section"); sections.forEach((sec) => sec.classList.remove("active")); document.getElementById(sectionId).classList.add("active");
  
  // Atualiza o título dinamicamente
    tituloSecao.textContent = btn.textContent.trim().split(" ")[1] || btn.textContent.trim(); }); });

// Efeito visual para simular atualização de dados
setInterval(() => {
  const valor = 12000 + Math.floor(Math.random() * 1000);
  document.getElementById("valor-vendas").textContent = `R$ ${valor.toLocaleString("pt-BR")}`;
  document.getElementById("vendas-hoje").textContent = `R$ ${(500 + Math.random() * 400).toFixed(2)}`; }, 5000);

 var precos = {
  "Iphone 18 Pro": "R$ 10.999,00",
  "Playstation 5 Pro": "R$ 6.999,00",
  "Nvidia GforceRTX 5090": "R$ 24.999,00",
  "Xbox series X": "R$ 4.999,00",
  "Mouseg403": "R$ 249,00",

  "Nvidia GforceRTX 4090": "R$ 14.999,00",
  "Nvidia GforceRTX 5060": "R$ 2.499,00",
  "Monitor g-syinc": "R$ 2.899,00",
  "Nvidia GforceRTX 5070": "R$ 4.499,00",

  "MacBook Air": "R$ 10.999,00",
  "Iphone 17 Pro Max": "R$ 11.499,00",
  "Iphone 18": "R$ 7.999,00",
  "Iphone Air": "R$ 9.499,00",
  "Air Pods Max 2": "R$ 5.999,00",

  "Samsung Galaxy S26 Ultra": "R$ 10.499,00",
  "Monitor Odyssey OLED G8": "R$ 7.499,00",
  'Samsung TV 77" OLED 4K S90H': "R$ 19.999,00",
  "Samsung Galaxy Book 4": "R$ 3.299,00",
  "Samsung Galaxy S24 Ultra": "R$ 6.499,00",

  "Microsoft Surface Book 2": "R$ 8.999,00",
  "Xbox Series X": "R$ 4.999,00",
  "Xbox Series S": "R$ 2.799,00",
  "Controle Xbox X25 Anniversary Limited Edition Series X/S": "R$ 599,00",
  "Fone Headset Modern Wireless": "R$ 549,00",

  "PS5 Pro": "R$ 6.999,00",
  "Alpha A7 IV": "R$ 17.999,00",
  "WH-1000XM5": "R$ 2.499,00",
  "Linha 30 anos da Playstation": "R$ 12.899,50"
};

var produtos = document.querySelectorAll(".eletronic");

produtos.forEach(function (produto) {
  var nome = produto.querySelector("h3").textContent.trim();
  if (precos[nome]) {
    produto.querySelector(".preco").textContent = precos[nome];
  }
});


var botoesDetalhes = document.querySelectorAll(".Detalhes");

botoesDetalhes.forEach(function (botao) {
  var texto = botao.parentElement.querySelector("div");

  texto.style.display = "none";

  botao.addEventListener("click", function () {
    if (texto.style.display === "none") {
      texto.style.display = "block";
    } else {
      texto.style.display = "none";
    }
  });
});

var linkMenu = document.querySelector("#abrir-menu");
var submenu = document.querySelector(".submenu");

linkMenu.addEventListener("click", function (evento) {
  evento.preventDefault();

  if (submenu.style.display === "block") {
    submenu.style.display = "none";
  } else {
    submenu.style.display = "block";
  }
});


var marcas = document.querySelectorAll(".marca");
var botoesMarca = document.querySelectorAll(".btn-marca");

marcas.forEach(function (marca) {
  if (marca.id !== "destaques") {
    marca.classList.add("escondido");
  }
});

botoesMarca.forEach(function (botao) {
  botao.addEventListener("click", function () {
    var alvo = botao.getAttribute("data-alvo");

    marcas.forEach(function (marca) {
      if (alvo === "todas" || marca.id === alvo) {
        marca.classList.remove("escondido");
      } else {
        marca.classList.add("escondido");
      }
    });


  });
});

const botoesCompra = document.querySelectorAll('.compra');

botoesCompra.forEach(function (botao) {
  botao.addEventListener("click", () => {
    var confirmacao = confirm("Deseja comprar o produto?");

    if (confirmacao === true) {
      var cpf = prompt("Informe seu CPF para a compra");

      if (cpf !== "" && cpf !== null) {
        var numcartao = prompt("Digite o numero do cartão");

        if (numcartao != "" && numcartao != null) {
          var senha = prompt("Digite a senha do cartão");

          if (senha != "" && senha != null) {
            alert("Compra CONFIRMADA");
          } else {
            alert("Compra cancelada");
          }
        } else {
          alert("Compra cancelada");
        }
      } else {
        alert("Compra cancelada");
      }
    }
  });
});

const burguer = document.querySelector('#burguer')
const menu = document.querySelector('.menu')

burguer.addEventListener('click', () => {
  menu.classList.toggle('exibir')
   
});
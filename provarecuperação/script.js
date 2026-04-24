// QUESTÃO 1 – CONTROLE DE ACESSOS
// Um sistema registrou os acessos ao site: [10,5,8,12,7]
// Mostre todos os valores no console e calcule o total de acessos.
//1
// let valores = [10, 5, 8, 12, 7];
// let soma = 0;
// for (i = 0; i < valores.length; i++) {
//   soma += valores[i];
// }
// console.log(valores, soma);

// QUESTÃO 2 – DESCONTO
// Crie uma função que receba um valor e retorne o valor com 20% de desconto.
// function desconto(valor) {
//   let desconto = valor * 0.2;
//   return (precoFinal = valor - desconto);
// }
// console.log(desconto(200));

// QUESTÃO 3 – USUÁRIO
// Dado o objeto: nome: "João", idade: 30, cidade: "Porto Alegre"
// Mostre no console: Usuário João mora em Porto Alegre
// let pessoa = {
//   nome: "João",
//   idade: 30,
//   cidade: "Porto Alegre",
// };
// console.log("Usuário " + pessoa.nome + " mora em " + pessoa.cidade);

// QUESTÃO 4 – LISTA
// Dado o array: ["Lucas","Mariana","Pedro","Fernanda","Rafael"]
// Mostre o primeiro e o último elemento.
// let lista = ["Lucas", "Mariana", "Pedro", "Fernanda", "Rafael"];
// console.log(lista[0]);
// console.log(lista[lista.length - 1]);

// QUESTÃO 5 – BOTÃO
// Crie um botão que ao clicar mostre no console: Operação realizada com sucesso
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
// </head>
// <body>
//     <button id="botao" >Clique</button>
//     <script>
//         let botao = document.getElementById("botao");
//         botao.addEventListener('click', () => {
//             console.log("Operação realizada com sucesso")
//         })
//     </script>
// </body>
// </html> 

// QUESTÃO 6 – FILTRO
// Dado o array: [50,120,300,80,200,30]
// Mostre apenas os valores maiores que 100.]
// let valoresMaiores = [50, 120, 300, 80, 200, 30];
// for (i = 0; i < valoresMaiores.length; i++) {
//   if (valoresMaiores[i] > 100) console.log(valoresMaiores[i]);
// }

// QUESTÃO 7 – TOTAL
// Dado o array: [500,200,150,100]
// Crie uma função que retorne o total dos valores.
// let totalValores = [500, 200, 150, 100];
// function valorTotal() {
//   let somaT = 0;
//   for (i = 0; i < totalValores.length; i++) {
//     somaT += totalValores[i];
//   }
//   return somaT;
// }
// console.log(valorTotal())

// QUESTÃO 8 – NOTAS
// Dado:
// {nome:"Lucas",nota:6}
// {nome:"Mariana",nota:9}
// {nome:"Pedro",nota:7}
// {nome:"Fernanda",nota:5}
// Mostre apenas quem tem nota maior ou igual a 7.
// let alunos = [
//   { nome: "Lucas", nota: 6 },
//   { nome: "Mariana", nota: 9 },
//   { nome: "Pedro", nota: 7 },
//   { nome: "Fernanda", nota: 5 },
// ];
// for (i = 0; i < alunos.length; i++) {
//   if (alunos[i].nota >= 7) {
//     console.log(alunos[i].nome);
//   }
// }

// QUESTÃO 9 – INPUT
// Crie um input e um botão.
// Ao clicar, mostrar um alert com: Valor digitado: X
// <!DOCTYPE html>
// <html lang="en">
//   <head>
//     <meta charset="UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Document</title>
//   </head>
//   <body>
//     <input id="texto" type="text" />
//     <button id="botao" >Clique</button>
//     <script>
//       let botao = document.getElementById("botao");
//       botao.addEventListener("click", () => {
//         let digitado = document.getElementById("texto").value;
//         alert("Valor digitado: " + digitado);
//       });
//     </script>
//   </body>
// </html>


// QUESTÃO 10 – DOBRO
// Dado o array: [2,4,6,8]
// Crie um novo array com os valores dobrados.
// let valor = [2,4,6,8]
// let dobro = []
// for (i = 0; i < valor.length; i++){
//    dobro[i] = valor[i] * 2 
// }
// console.log(dobro)

/*Exercício:
Use map para gerar um novo array com 10% de desconto.
*/

const precos = [10, 20, 30, 40];

const desconto = precos.map((precoD)=>{
    return precoD * 0.9
});

console.log(desconto);


/*
Lista de nomes escritos de qualquer jeito:

Use map para retornar um novo array com os nomes:
primeira letra maiúscula
restante minúsculo
Ex: "ana" → "Ana"
*/

const nomes = ["ana", "JoÃO", "maRIA"];

const nomesCorrigidos = nomes.map((nome)=>{
    // tudo minúsculo
    const nomeMinusculo = nome.toLowerCase();

    //primeiro maiúsculo
    const primeiroMaiusculo = nomeMinusculo.charAt(0).toUpperCase();

    const restanteNome = nomeMinusculo.slice(1);

    return primeiroMaiusculo + restanteNome;
});

console.log(nomesCorrigidos);
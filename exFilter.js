//Use filter para retornar apenas quem é maior de idade.

const idades = [12, 17, 22, 30, 15, 19, 18];

const maiorIdade = idades.filter((idade)=>{
    return idade >= 18;
})

console.log(maiorIdade);


//Filtrar apenas os produtos com preço acima de 100.
const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 120 },
  { nome: "Monitor", preco: 900 }
];

const acimaCem = produtos.filter((produto)=>{
    return produto.preco >= 100;
})

console.log(acimaCem);
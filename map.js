// const numeros = [10,20,58,343,4];

// const quadruplo = numeros.map((numero=>{
//     return numero * 4;
// }))

// console.log(quadruplo);

const produtos = [
  { id: 5, nome: "Câmera DSLR Canon", preco: 3200.00, temDesconto: true, quantidade: 1 },
  { id: 6, nome: "Tablet iPad Air", preco: 4199.00, temDesconto: false, quantidade: 8 },
  { id: 7, nome: "Console PlayStation 5", preco: 4699.00, temDesconto: true, quantidade: 2 },
  { id: 8, nome: "Smartwatch Apple Watch", preco: 2499.00, temDesconto: false, quantidade: 7 },
  { id: 9, nome: "Impressora HP Multifuncional", preco: 599.90, temDesconto: true, quantidade: 5 },
  { id: 10, nome: "Caixa de Som Portátil Sony", preco: 1000.00, temDesconto: false, quantidade: 3 }
];





const faturamentoTotal = produtos.map((produto) =>{
    return{...produto, quantidade: produto.quantidade + 10}
}).filter(produto => produto.temDesconto).reduce((acumulador,produto)=> acumulador + (produto.preco * produto.quantidade),0);

console.log(faturamentoTotal.toLocaleString('pt-br',{style:'currency', currency:'brl'}));














// //criar um novo array e formatar a moeda e dando desconto 
// const novosProdutos = produtos.map((produto => {
    
//     const novoPreco = produto.temDesconto ? produto.preco * 0.9 : produto.preco

//     return{
//         id: produto.id,
//         nome: produto.nome,
//         preco: novoPreco.toLocaleString('pt-br',{
//             style: 'currency', currency: 'brl'
//         }),
//         quantidade: produto.quantidade,
//     }
// }))


// //qual será o faturamento se vendermos todo o estoque

// const totalVendas = produtos.reduce((acumulador, produto) =>{
//     return acumulador + produto.preco * produto.quantidade;
// },0);


// console.log(totalVendas.toLocaleString('pt-br',{
//     style: 'currency', currency: 'brl'
// }));














//REDUCE
// const numero = [1,2,3,4,5];

// const soma = numero.reduce((acumulador, atual)=>{
//     const resultado = acumulador + atual
//     return resultado
// })

// console.log(soma);
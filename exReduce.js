//Use reduce para calcular o total gasto.
const compras = [
  { item: "Arroz", preco: 20 },
  { item: "Feijão", preco: 12 },
  { item: "Carne", preco: 50 }
];


const gasto = compras.reduce((acumulador,atual)=>{
    const total = acumulador + atual.preco
    return total
},0);

console.log(`O valor total gasto foi R$${gasto}`);
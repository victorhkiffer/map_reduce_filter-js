/*
Exercício:

1. Use filter para pegar apenas quem tirou nota ≥ 6

2. Depois use map para retornar apenas os nomes desses alunos
*/
const alunos = [
  { nome: "Lucas", nota: 7 },
  { nome: "Mariana", nota: 5 },
  { nome: "Victor Hugo", nota: 10 },
  { nome: "Marcos", nota: 6 },
  { nome: "Luciana", nota: 4 }
];

const notaSeis = alunos.filter((aluno)=>{
    return aluno.nota >= 6;
}).map((resultado)=>{
    return resultado.nome;
});



console.log(`Esses Seguintes alunos passaram: ${notaSeis}`);


/*
1.Filtrar despesas acima de 100

2.Somar os valores usando reduce
*/

const despesas = [
  { titulo: "Energia", valor: 120 },
  { titulo: "Água", valor: 80 },
  { titulo: "Internet", valor: 150 },
  { titulo: "gas", valor: 100 },
  { titulo: "Gato Net", valor: 20 }
];

const total = despesas.filter((despesa)=>{
    return despesa.valor >= 100;
}).reduce((acumulador,atual)=>{
    const despesaFinal = acumulador + atual.valor;
    return despesaFinal;
},0)

console.log(total);


/*
1.Use map para arredondar as notas para cima

2.Depois use reduce para calcular a média fina
*/

const notas = [7.28, 9.8, 6.6, 8.9];

const notasArredondadas = notas.map((nota)=>{
    return Math.round(nota);
});

const somarNotas = notasArredondadas.reduce((acumulador,atual)=>{
    return (acumulador + atual);
},0);

const media = somarNotas/4;



console.log(media);




/*
Calcular o valor total gasto somente com eletrônicos, aplicando 5% de desconto neles.

Passos esperados:

filter → pegar só eletrônicos

map → aplicar 5% de desconto

reduce → somar o valor final
*/

const produtos = [
  { nome: "TV", preco: 2000, categoria: "Eletrônico" },
  { nome: "Celular", preco: 1500, categoria: "Eletrônico" },
  { nome: "Camiseta", preco: 50, categoria: "Vestuário" },
  { nome: "Geladeira", preco: 3200, categoria: "Eletrônico" }
];


const ValorFinalEletro = produtos.filter((produto)=>{
    return produto.categoria === "Eletrônico";
}).map((desconto)=>{
    return desconto.preco * 0.05;
}).reduce((acumulador, atual)=>{
    return acumulador + atual
},0)

console.log(ValorFinalEletro);



/*
Calcule o faturamento total por vendedor
*/

const vendas = [
  { vendedor: "João", valor: 500 },
  { vendedor: "Ana", valor: 1200 },
  { vendedor: "João", valor: 300 },
  { vendedor: "Ana", valor: 400 },
  { vendedor: "Carlos", valor: 800 }
];


const faturamentoTotal = vendas



/*
Exercício:

Crie um relatório com:

nomes de usuários ativos

apenas maiores de idade

em maiúsculo

e quantos são no total

Passos esperados:

filter (ativo)

filter (idade ≥ 18)

map (nome maiúsculo)

reduce (contar)
*/


const usuarios = [
  { nome: "Julia", idade: 20, ativo: true },
  { nome: "Pedro", idade: 16, ativo: false },
  { nome: "Amanda", idade: 30, ativo: true },
  { nome: "Roberto", idade: 17, ativo: true }
];


const ativoMaiorIdade = usuarios.filter((usuario)=>{
    return usuario.ativo === true && usuario.idade >= 18;
})

const totalUsuarios = ativoMaiorIdade.reduce((acumulador)=>{
    return acumulador + 1;
},0);

const nomes = ativoMaiorIdade.map((u) => u.nome);

console.log(`São ${totalUsuarios} ativos e maiores de idade, os usuários são: ${nomes.join(", ")}`);
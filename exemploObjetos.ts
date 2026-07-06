// TypeScript (tipos definidos na declaração)
let produto: { nome: string; preco: number } = {
    nome: "Notebook",
    preco: 3000
};

produto.preco = 2800; //

// Modificar uma propriedade existente
produto.preco = 2800;
console.log(produto.preco); // 2800

// Adicionar uma nova propriedade
produto.estoque = 15;
console.log(produto.estoque); // 15

let aluno = {
nome: "João",
idade: 20,
endereco: { // propriedade que é um objeto
cidade: "São Paulo",
estado: "SP"
}
};

// Acessando propriedades aninhadas
console.log(aluno.endereco.cidade); // "São Paulo"
console.log(aluno.endereco.estado); // "SP"
type Usuario = {
    Nome: string;
    Idade: number;
    ativo: boolean;
    email: string;
    endereço: {
        cidade: string;
        cep: string;
        estado: string;
    };
};

let users: Usuario[] = [
    {
        Nome: "João Silva",
        Idade: 18,
        ativo: true,
        email: "joaosilva@gmail.com",
        endereço: {
            cidade: "São Paulo",
            cep: "SP",
            estado: "São Paulo"
        }
    },
    {
        Nome: "Caio Guimarães",
        Idade: 60,
        ativo: true,
        email: "caioguimaraes@gmail.com",
        endereço: {
            cidade: "São Paulo",
            cep: "SP",
            estado: "São Paulo"
        }
    },
    {
        Nome: "Celso Portiolli",
        Idade: 46,
        ativo: true,
        email: "onzedesetembro@gmail.com",
        endereço: {
            cidade: "São Paulo",
            cep: "SP",
            estado: "São Paulo"
        }
    },
    {
        Nome: "Lucas Tadeu",
        Idade: 20,
        ativo: true,
        email: "tadeujudas@gmail.com",
        endereço: {
            cidade: "São Paulo",
            cep: "SP",
            estado: "São Paulo"
        }
    }
];

console.log("Relatório de usuários:");

for (const usuario of users) {
    if (usuario.ativo) {
        console.log(`Usuário ativo: ${usuario.Nome} | Idade: ${usuario.Idade} | Email: ${usuario.email} | CEP: ${usuario.endereço.cep} | Cidade: ${usuario.endereço.cidade} | Estado: ${usuario.endereço.estado}`);
    } else {
        console.log(`Usuário inativo: ${usuario.Nome} | Idade: ${usuario.Idade} | Email: ${usuario.email} | CEP: ${usuario.endereço.cep} | Cidade: ${usuario.endereço.cidade} | Estado: ${usuario.endereço.estado}`);
    }
}

//Alteração//

console.log(`Alteração:`)

users[1].Idade = 40;

for (const usuario of users) {
    if (usuario.ativo) {
        console.log(`Usuário ativo: ${usuario.Nome} | Idade: ${usuario.Idade} | Email: ${usuario.email} | CEP: ${usuario.endereço.cep} | Cidade: ${usuario.endereço.cidade} | Estado: ${usuario.endereço.estado}`);
    } else {
        console.log(`Usuário inativo: ${usuario.Nome} | Idade: ${usuario.Idade} | Email: ${usuario.email} | CEP: ${usuario.endereço.cep} | Cidade: ${usuario.endereço.cidade} | Estado: ${usuario.endereço.estado}`);
    }
}

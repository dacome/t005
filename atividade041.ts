let senha: string = 'adminasdasd3';
let temNumero: boolean = false;

for (let i:number = 0; i < senha.length; i++) {
    
    if(/[0-9]/.test(senha[i])){
        temNumero = true;
        break;

    }    
}

if(senha.length>8 && temNumero){
    console.log("Senha válida");
}else{
    console.log("Sennha não atende aos requisitos.");
}


// Entrada de dados
const nota: number = 85;
const frequencia: number = 90;

// Cálculo da média ponderada
const mediaPonderada: number = (nota * 0.6) + (frequencia * 0.4);

// Exibição do resultado formatado
console.log(`Média ponderada: ${mediaPonderada.toFixed(2)}`);
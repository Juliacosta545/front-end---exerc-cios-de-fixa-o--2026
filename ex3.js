const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question ("Informe o seu peso : ", (valor1) => {
    rl.question ("Informe a sua altura : ", (valor2) => {

         let n1 = Number(valor1);
         let n2 = Number(valor2);

         console.log("Resultado do índice de massa corporal : ");
         console.log("IMC:" + (n1/ n2 * n2));
        

    });
});
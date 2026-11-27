// Funcions
// 19.1.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al quadrat.

//     let numero = Number(prompt("introdueix un nombre"));
    
//  function nombreelevat(){
//     let n = numero * numero;
//     return n; 
//  }  
// let resultat;
// resultat = nombreelevat();
// console.log(resultat)

// 19.2.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al cub. 

// let numero = Number(prompt("introdueix un nombre"));
// function nombreelevat(parametre1){
//     let n = parametre1 * parametre1 * parametre1;
//     return n; 
// }  
// let resultat;
// resultat = nombreelevat(numero);
// console.log(resultat)

// 19.3.- Crea una funció que rebi un nombre i retorni aquest nombre elevat a la potència que li indiquem com a segon paràmetre.

// let numero = Number(prompt("introdueix un nombre"));
// let numero2 = Number(prompt("introdueix un segon nombre"));

// function nombreElevat(parametre1, parametre2){
//     let n = Math.pow(parametre1, parametre2);
//     return n; 
// }  
// let resultat;
// resultat = nombreElevat(numero, numero2);
// console.log(resultat)

//  19.4.- Crea una funció que donat un valor en milles retorni la seva equivalència en metros.
// 1 milla = 1852 metros.

// let milles = Number(prompt("introdueix un nombre en milles"));

// function millesAmetros(parametre1){
//     let n = parametre1 * 1852;
//     return n; 
// }  
// let resultat;
// resultat = millesAmetros(milles);
// console.log(resultat)  

// 19.5.- Crea una funció que, donat un nombre del 0 al 10 retorni una cadena de caràcters amb el nom del nombre donat. 

// let numero = Number(prompt("introdueix un nombre del 0 al 10"));

// function nombreACadena(parametre1){
//     let n;
//     switch(parametre1){
//         case 0:
//             n = "zero";
//             break;
//         case 1:
//             n = "u";
//             break;
//         case 2:
//             n = "dos";
//             break;
//         case 3:
//             n = "tres";
//             break;
//         case 4:
//             n = "quatre";
//             break;
//         case 5:
//             n = "cinc";
//             break;
//         case 6:
//             n = "sis";
//             break;
//         case 7:
//             n = "set";
//             break;
//         case 8:
//             n = "vuit";     
//             break;
//         case 9:
//             n = "nou";
//             break;
//         case 10:
//             n = "deu";
//             break;
//     }
//     return n;
// }

// let resultat;
// resultat = nombreACadena(numero);
// console.log(resultat)

// 19.6.- Crea una funció que, rebut un nombre de segons retorni una cadena de caràcters on es digui quantes hores minuts i segons són. 

// let segons = Number(prompt("introdueix un nombre de segons"));

// function convertirSegons(parametre1){
//     let hores = Math.floor(parametre1 / 3600);
//     let minuts = Math.floor((parametre1 % 3600) / 60);
//     let segonsRestants = parametre1 % 60;
//     return hores + " hores, " + minuts + " minuts, " + segonsRestants + " segons";
// }

// let resultat;
// resultat = convertirSegons(segons);
// console.log(resultat)

// 19.7.- Crea una funció que, donades les hores treballades en una setmana i el salari brut per hora, calculi el seu salari. Si les hores treballades són més de 40, aquestes hores sobreres, es pagaran un 50% més cares que una hora normal.

// let horesTreballades = Number(prompt("Introdueix les hores treballades en una setmana"));
// let salariBrutHora = Number(prompt("Introdueix el salari brut per hora"));

// function calcularSalari(parametre1, parametre2){
//     let salari;
//     if (parametre1 <= 40) {
//         salari = parametre1 * parametre2;
//     } else {
//         let horesSobreres = parametre1 - 40;
//         salari = (40 * parametre2) + (horesSobreres * parametre2 * 1.5);
//     }
//     return salari;
// }

// let resultat;
// resultat = calcularSalari(horesTreballades, salariBrutHora);
// console.log("El salari total és: " + resultat);

// 19.8.- Fer una funció que, donat un any, retorni si és de traspàs o no. Un any és de traspàs si és divisible per 4 i no per 100, però sí si és divisible per 400. El valor retornat per la funció haurà de ser un valor booleà.

// let any = Number(prompt("Introdueix un any"));

// function esAnyTraspas(parametre1){
//     if ((parametre1 % 4 === 0 && parametre1 % 100 !== 0) || (parametre1 % 400 === 0)) {
//         return true;
//     } else {
//         return false;
//     }
// }

// let resultat;
// resultat = esAnyTraspas(any);
// console.log("L'any " + any + " és de traspàs? " + resultat);

// 19.9.- La funció Math.random() de JavaScript retorna un valor dins del rang [0,1) (0 inclòs, 1 no inclòs). La funció Math.floor(valor) ens retorna valor eliminant els decimals. Fent servir aquestes funcions, crear una funció que donats dos valors min i max ens calculi un nombre aleatori entre min i max, ambdòs inclosos.

// let min = Number(prompt("Introdueix el valor mínim"));
// let max = Number(prompt("Introdueix el valor màxim"));

// function nombreAleatori(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// let resultat;
// resultat = nombreAleatori(min, max);
// console.log("El nombre aleatori entre " + min + " i " + max + " és: " + resultat);

// 19.10.- Crea una funció en la que donat un text, indiqui si és o no un palíndrom.
// Exemples de palíndroms:
// - "amad a la dama"
// - "anna"
// - "azuza"
// - "3003"
// - "1001001"

// let text = prompt("Introdueix un text");

// function esPalindrom(parametre1) {
//     // Eliminar espais i convertir a minúscules
//     let textNet = parametre1.replace(/\s+/g, '').toLowerCase();
//     // Comprovar si és igual al seu revers
//     let textRevers = textNet.split('').reverse().join('');
//     return textNet === textRevers;
// }

// let resultat;
// resultat = esPalindrom(text);
// console.log("El text '" + text + "' és un palíndrom? " + resultat); 

// 19.11.- Crea una funció que rebi una cadena de caràcters i retorni aquesta cadena
// codificada segons les següents regles:
// ● Es posaran les paraules en l’ordre invers
// ● Els caràcters que conformen les paraules també s’han d’invertir.
// ● Les vocals que apareguin s’han de canviar pel seu número equivalent (a=1, e=2, i=3,
// o=4 i u=5)
// Per exemple, donada la frase “The cat is in the roof.”
// Es retornarà això:
// .f44r 2ht n3 s3 t1c 2hT

// let frase = prompt("Introdueix una frase");

// function codificarFrase(parametre1) {
//     // Invertir l'ordre de les paraules
//     let paraules = parametre1.split(' ').reverse();
//     // Invertir els caràcters de cada paraula i substituir vocals
//     let paraulesCodificades = paraules.map(paraula => {
//         let paraulaInvertida = paraula.split('').reverse().join('');
//         return paraulaInvertida.replace(/a/g, '1')
//                                .replace(/e/g, '2')
//                                .replace(/i/g, '3')
//                                .replace(/o/g, '4')
//                                .replace(/u/g, '5');
//     });
//     // Unir les paraules codificades en una sola cadena
//     return paraulesCodificades.join(' ');
// }

// let resultat;
// resultat = codificarFrase(frase);
// console.log("Frase codificada: " + resultat);

// 19.12.- Crea una funció que rep els tres paràmetres següents: 2 nombres i un dels següents valors "+", "-", "*", "/", "%", "pot" i retorni el resultat de l'operació realitzada. Fes servir la instrucció switch.

// let num1 = Number(prompt("Introdueix el primer nombre"));
// let num2 = Number(prompt("Introdueix el segon nombre"));
// let operacio = prompt("Introdueix l'operació (+, -, *, /, %, pot)");

// function calcular(num1, num2, operacio) {
//     let resultat;
//     switch (operacio) {
//         case "+":
//             resultat = num1 + num2;
//             break;
//         case "-":
//             resultat = num1 - num2;
//             break;
//         case "*":
//             resultat = num1 * num2;
//             break;
//         case "/":
//             if (num2 !== 0) {
//                 resultat = num1 / num2;
//             } else {
//                 return "Error: Divisió per zero";
//             }
//             break;
//         case "%":
//             if (num2 !== 0) {
//                 resultat = num1 % num2;
//             } else {
//                 return "Error: Divisió per zero";
//             }
//             break;
//         case "pot":
//             resultat = Math.pow(num1, num2);
//             break;
//         default:
//             return "Operació no vàlida";
//     }
//     return resultat;
// }

// let resultat;
// resultat = calcular(num1, num2, operacio);
// console.log("El resultat de l'operació és: " + resultat);

// 19.13.- Crea una funció que rebi un nombre i retorni cert si aquest nombre és primer o fals en cas contrari. Per saber si un nombre és primer cal mirar si és divisible per algun dels nombres més petits que ell (menys l’u). Per exemple. Per saber si 11 és primer, miro si el residu de dividir 11 entre 2, 3, 4, 5, 6, 7, 8, 9 o 10 és 0. Si és 0 en algun cas, no és primer. (Nota: En realitat només cal provar si és divisible els n/2 nombres més petits que ell).

// let numero = Number(prompt("Introdueix un nombre"));

// function esNombrePrimer(parametre1) {
//     if (parametre1 <= 1) {
//         return false; // Els nombres menors o iguals a 1 no són primers
//     }
//     for (let i = 2; i <= Math.sqrt(parametre1); i++) {
//         if (parametre1 % i === 0) {
//             return false; // Si és divisible per algun nombre, no és primer
//         }
//     }
//     return true; // Si no és divisible per cap nombre, és primer
// }

// let resultat;
// resultat = esNombrePrimer(numero);
// console.log("El nombre " + numero + " és primer? " + resultat);

//19.14.- Crea una funció que donat un nombre N, retorni en una taula tots els nombres primers des d'1 fins a N. Fes servir la funció que has creat a l’exercici 19.13 per saber si el número és primer.

// let n = Number(prompt("Introdueix un nombre N"));

// function esNombrePrimer(parametre1) {
//     if (parametre1 <= 1) {
//         return false; // Els nombres menors o iguals a 1 no són primers
//     }
//     for (let i = 2; i <= Math.sqrt(parametre1); i++) {
//         if (parametre1 % i === 0) {
//             return false; // Si és divisible per algun nombre, no és primer
//         }
//     }
//     return true; // Si no és divisible per cap nombre, és primer
// }

// function nombresPrimersFinsAN(n) {
//     let primers = [];
//     for (let i = 2; i <= n; i++) {
//         if (esNombrePrimer(i)) {
//             primers.push(i);
//         }
//     }
//     return primers;
// }

// let resultat;
// resultat = nombresPrimersFinsAN(n);
// console.log("Els nombres primers des d'1 fins a " + n + " són: " + resultat);

// 19.15.- Crea una funció que, donada una taula amb nombres, retorni quants primers hi ha dins la taula (fes servir la funció de l’exercici 19.13 per decidir si un número és o no primer).

// let taula = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

// function esNombrePrimer(parametre1) {
//     if (parametre1 <= 1) {
//         return false; // Els nombres menors o iguals a 1 no són primers
//     }
//     for (let i = 2; i <= Math.sqrt(parametre1); i++) {
//         if (parametre1 % i === 0) {
//             return false; // Si és divisible per algun nombre, no és primer
//         }
//     }
//     return true; // Si no és divisible per cap nombre, és primer
// }

// function comptarPrimers(taula) {
//     let comptador = 0;
//     for (let i = 0; i < taula.length; i++) {
//         if (esNombrePrimer(taula[i])) {
//             comptador++;
//         }
//     }
//     return comptador;
// }

// let resultat;
// resultat = comptarPrimers(taula);
// console.log("Hi ha " + resultat + " nombres primers dins la taula.");

// 19.16.- Crea una funció que, donada una cadena de caràcters tipus "abcdefghijklmn." acabada sempre en punt, retorni quantes a hi ha a la cadena (podem decidir que la cadena s’acaba quan arribem al punt o fer servir la propietat .length)


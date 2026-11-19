//Exercici 3.1
//Escriu un script que contingui una funció a la qual se li passa com a paràmetre un nombre enter i retorna com a resultat una cadena de text que indica si el número és parell o imparell. Mostra per pantalla el resultat retornat per la funció. 

// function parellImparell(numero){
//     if (numero % 2 == 0){
//         return "El número és parell"
//     } else{
//         return "El número és imparell"
//     }
// }   

// let numero = Number(prompt("Introdueix un número"))
// console.log(parellImparell(numero))

// Exercici 3.2
//Escriu un script que comprovi si un any donat és de traspàs. Un any és de traspàs si és múltiple de 4, excloent els que siguin múltiples de 100, però no els que siguin múltiples de 400. Per exemple, l'any 1900 no va ser de traspàs, el 2000 sí i el 2100 no ho és.
// function esTraspas(any){
//     if (any % 4 === 0 && any % 100 !== 0 || any % 400 === 0){
//         return "L'any és de traspas"
//     } else {
//         return "L'any no és de traspas"
//     }
// }

// let any = Number(prompt("introdueix un any"))
// console.log(esTraspas(any))

// Exercici 3.3
// Feu un script que inclogui una funció que, donat un enter N, retorni ∑ (1 / n2 ) per a 0 < n ≤ N.

// function suma(N){
//     let suma = 0;
//     for (let n = 1; n <= N; n++){
//         suma += 1 / (n * n);
//     }
//     return suma;    
// }

// let N = Number(prompt("Introdueix un número"))
// console.log(suma(N))

// Exercici 3.4
// Feu una funció que calculi la nota final d'un alumne. L'script ha de rebre per teclat el següent:  Nota final d’avaluació continuada, Nota de pràctiques i Nota d’examen, i es mostrarà per pantalla la nota final en base a les formules donades.

// El càlcul de la nota final serà diferent depenent de si l’estudiant ha seguit o no l’avaluació continuada, i de la nota d’aquesta:

// Si la nota d’avaluació continuada és més gran o igual que 5, la nota final la calcularem com: 

// NOTA_FINAL = 0,2 * NOTA_AC + 0,4 * NOTA_PRACT + 0,4 * NOTA_EXAMEN 

// Si la nota d’avaluació continuada és menor que 5, la nota final la calcularem com: 

// >NOTA_FINAL = 0,4 * NOTA_PRACT + 0,6 * NOTA_EXAMEN 

// On NOTA_FINAL és la nota final de l’assignatura que hem de calcular, NOTA_AC és la nota d’avaluació continuada, NOTA_PRACT és la nota de pràctiques, i NOTA_EXAMEN és la nota de l’examen. 

// La funció ha de retornar una cadena que contingui el valor numèric de la nota final obtinguda per l’alumne, seguit de la nota però en format lletra, fent servir la següent taula de conversió: 


// Si la nota final és menor que 5 tindrà una D. 
// Si la nota final és major o igual que 5 i menor que 6,5 tindrà una C.
// Si la nota final és major o igual que 6,5 i menor que 8 tindrà una B. 
// Si la nota final és major o igual que 8 i menor que 10 tindrà una A.
// >I si la nota final és un 10 tindrà una H. 
// Important: Totes tres notes seran valors numèrics, i podem suposar que sempre tindrem els tres valors i seran més grans o iguals que 0. 

// function notafinal(notaAC, notaPract, notaExamen){
//     let notaFinal;
//     if (notaAC >= 5) {
//         notaFinal = 0.2 * notaAC + 0.4 * notaPract + 0.4 * notaExamen;
//     } else {
//         notaFinal = 0.4 * notaPract + 0.6 * notaExamen;
//     }

//     let qualificacio;
//     if (notaFinal < 5) {
//         qualificacio = "D";
//     } else if (notaFinal < 6.5) {
//         qualificacio = "C";
//     } else if (notaFinal < 8) {
//         qualificacio = "B";
//     } else if (notaFinal < 10) {
//         qualificacio = "A";
//     } else {
//         qualificacio = "H";
//     }

//     return `${notaFinal.toFixed(2)} (${qualificacio})`;
// }

// Exercici 3.5
// Hem organitzat un concurs a Twitter que consisteix en fer relats curs (màxim 280 caràcters) amb el màxim número de paraules de 5 caràcters. Per poder donar el premi, el que volem fer és classificar tots  els tuits segons el nombre de paraules de 5 caràcters que tenen i, per tant, necessitem una funció que, donada una frase, ens retorni el número de paraules de 5 caràcters que té.

// Per fer aquesta funció haurem de tenir en compte que: 

// Totes les frases acaben en un punt (.) y totes comencen sempre per una paraula. 
// Una paraula acaba quan apareix una coma (,) o un espai en blanc. 
// Les frases només poden tenir lletres, comes, espais en blanc y el punt final. No tindrem en compte que pugui aparèixer cap altre caràcter. 
// Per conèixer la llargària de la frase (quants caràcters té) podem fer servir la propietat length del Strings de JavaScript (consulteu https://developer.mozilla.org/es/docs/Web/JavaScript/Referencia/Objetos_globales/Str ing/length per saber com fer-la servir). 

// function comptaParaulesDe5(frase){
//     let paraules = frase.split(/[\s,]+/); // Dividim la frase en paraules utilitzant espais i comes com a separadors
//     let comptador = 0;

//     for (let paraula of paraules) {
//         if (paraula.length === 5) {
//             comptador++;
//         }
//     }

//     return comptador;
// }

// Exercici 3.6
// A partir de l’experiència del concurs anterior hem decidir fer un concurs semblant cada setmana. Però cada setmana volem comptar paraules amb diferents números de lletres. Així aquesta setmana seran paraules de 7 lletres, la setmana vinent de 4 i l’altre de 3. Què cal modificar a la funció per a que puguem fer servir la mateixa funció totes les setmanes? 

// function comptaParaulesDeN(frase, n){
//     let paraules = frase.split(/[\s,]+/); // Dividim la frase en paraules utilitzant espais i comes com a separadors
//     let comptador = 0;

//     for (let paraula of paraules) {
//         if (paraula.length === n) {
//             comptador++;
//         }
//     }

//     return comptador;
// }

// Exercici 3.7
// Un conegut que ha vist els nostres concursos ens ha preguntat com ho fem per comptar les paraules d’un determinat número de lletres. Un cop l’hem explicat ens ha demanat si li podíem fer una funció que, donada una frase, ens retorni a una taula quantes paraules hi ha amb 1, 2, 3, 4, 5, 6 o 7 lletres.

// function comptaParaulesPerLlargada(frase){
//     let paraules = frase.split(/[\s,]+/); // Dividim la frase en paraules utilitzant espais i comes com a separadors
//     let comptador = Array(7).fill(0); // Inicialitzem un array de 7 elements amb zeros

//     for (let paraula of paraules) {
//         if (paraula.length >= 1 && paraula.length <= 7) {
//             comptador[paraula.length - 1]++;
//         }
//     }

//     return comptador;
// }
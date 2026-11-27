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

// 
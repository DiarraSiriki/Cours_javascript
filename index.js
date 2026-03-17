/*
function prevoirAge()
{
   let age = prompt("quel age avez-vous?");
   let age = parseFloat(age);
   let age = Number(age)
   //age = parseInt(age);
   alert ("Bientot vous aurez" + (age +1) +" ans.");
}
prevoirAge(); 

function calculerImc(poids, taille, ){

    
    let resultat = poids/taille**2;
    
    return resultat;
}

let poids = prompt("veillez entrez votre poids en kg");
let taille = prompt("veillez entrez votre taille en m");
alert(calculerImc(poids, taille));


 let age =18 ;

if (age <18) {
    console.log("vous n'etes pas majeur");
}
else if (age <21){
    console.log("vous etes majeur en france");
}
else {
    console.log("vous etes majeur partout , a vous les casino!");
}


function timer(secondes) {
    if(secondes > 0) {
        console.log(secondes);
        timer(secondes - 1);
    }
    else {
     console.log(secondes);
    }
}
timer(10);


let joursemaine = prompt('veillez saisir un nombre')

   joursemaine = parseInt(joursemaine)

switch (joursemaine) {

     default:
        alert('la semaine compte combien de jour chez vous?')

    case 1:
        alert('lundi');
        break;

    case 2:
        alert('mardi');
        break;

    case 3:
        alert('mercredi');
        break;

    case 4:
        alert('jeudi');
        break;

    case 5:
        alert('vendredi');
        break;

    case 6:
        alert('samedi');
        break;

    case 7:
        alert('dimanche');
        break;

}
        




   //   les tableaux

   let tableau1 = [['mark','jeff','bill'],['Zukerberg','Bezos','Gtes']];
tableau1.splice(2,0,['30','45','70'])
console.log(tableau1);



// for in

let panier = ['fraise','banane' ,'poire']

//for (const fruit in panier)
for (const fruit of panier)  {
   console.log(panier.indexOf(fruit))
   //panier[fruit] = 'pomme'
}
//console.log(panier)
  

tableauAssociatif = {
    'prenom'    : 'Mark',
    'nom'       : 'Zuckerberg',
    'poste'     :  'PDG de Facebook',
}


let chaine = '';

for (const valeur in tableauAssociatif) {
    
    chaine += (valeur + ' : ' + tableauAssociatif [valeur] + '\n');
    
}
console.log(chaine)



*/ 


//mote de passe

 let nbre = prompt("saisir un nombre")
 

function nbrCractere(nbre) {
       let caractere += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789!%µ&ç"
       let motdpasse=''
       for(let i=0; i<nbre; i++){
         
       }

}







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

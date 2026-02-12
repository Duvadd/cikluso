

//1-2
let sorokszama = 6
let betu = "*"
for (let i = 0; i < sorokszama; i++){
    console.log(betu.repeat(i))
}

//3.
for (let i= 99; i > 0; i--){
       if(i % 3 === 0) 
    console.log(i)
}

//5.
let N = 10
osszeg = 0
for(let i = 1; i <= N; i++){
    osszeg += 1
}

console.log(`az elso ${N} természedótes szam osszege ${osszeg}`)

//5.
let N2 = 10

for(let i = 1; i <= 10; i++){
console.log(`${i} x ${N2} = ${i*N2}`);
}

//11.
let dobasszam = 0
let dobasosszeg = 0

while(true){
    let dobas = Math.floor(Math.random() * 6) + 1
    console.log(dobas);

    dobasszam++
    dobasosszeg += dobas

    if(dobas === 6)
        break;
}

//13.
let dobasatlag = dobasosszeg / dobasszam
console.log(`A dobasok atlaga ${dobasatlag}`)

let hatosdobasszam = 0 

while(hatosdobasszam < 3){
    let dobas = Math.floor(Math.random() * 6) + 1
    console.log(dobas);

    dobasszam++
    dobasosszeg += dobas

    if(dobas === 6)
        break;
}

let dobasatlag2 = dobasosszeg / dobasszam
console.log(`A dobasok atlaga ${dobasatlag}`)

//14.
paros = false
while (true) {
    let szam = parseInt(prompt("Kérem adj meg egy szamot (0-tol kilepsz"))
    console.log(szam);
    if(isNaN(szam)){
        alert("ervenytelen bevitel")
        continue;
    }
    {
    let (szam === 0)
        break;
    }
    {
    if(szam % 2 === 0)
        paros = true
    }
    
}
if(paros){
    console.log("Volt kozte páros")
}
else{
    console.log("nem volt közötte páros")
}
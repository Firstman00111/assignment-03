// ****problem-01(Divide the Asset)****


var area = 800;
var rohim = area / 2;
var korim = area / 2;

console.log(rohim,'ami mot somportir 50% pailam');







// ****problem-2(cycle or laptop)*****

var money = 4000;

if(money >= 45000){
    console.log('Laptop kine dibe');
}
else{
        if(money >= 10000) {
            console.log('cycle kibe dibe');
            }
        else{
            console.log('chocolet kine dibo');
        }
}








let sum = 0;

for(ran = 1; ran <= 30; ran++)
    
    if(ran % 3 === 0){
        sum++;
        console.log(sum);
        sum++;
        console.log(sum);
        sum++;
        console.log(sum,ran);
       
        // console.log(ran,'sjdkfkjkf');
    }






// **********problem-4***********
var fileName = '#pdfData.jpg';

if(fileName.startsWith('#') || fileName.endsWith('.pdf') || fileName.endsWith('.docx')){
    console.log("Store");
}

else{
    console.log("Delete");
}







// ************problem-5**************
var student = {
    name : 'hridoy',
    roll : 39,
    Depermant : 'BSS'
}

var email = student.name + student.roll + '.' + student.Depermant + "@hp.ac.bd";
console.log(email);



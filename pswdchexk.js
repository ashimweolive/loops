let attempt=3;
let input="";
const correctpassword="secure123";
 while (attempt>0 ){
input= prompt (`Enter password(${attempt} attempts remaining)`);
if(input === correctpassword){
    console.log("Access granted");
    break;

}
if(input===null){
    alert("password entry cancelled");
    console.log("user cancelled the prompt");
    break;
}
else{
    attempt --;
    if(attempt>0){
        alert("wrong password, try again");

    }else{
        alert("Aceess denied. your acount is locked");
        console.log("Acount locked due to  too many failed attempts");
    }
}
 }
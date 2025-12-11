function vote(){
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;

if(age>18){
    //alert("Eligible to vote");
    par.innerHTML = "You are elegible"
}else{
    //alert("you are minor");
    par.innerHTML = "You are child"
}
}
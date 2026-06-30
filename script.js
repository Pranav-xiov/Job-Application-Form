document.getElementById("myForm").addEventListener("submit", function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let phone=document.getElementById("phone").value.trim();

let message=document.getElementById("message").value.trim();

let result=document.getElementById("result");

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(name===""){

result.style.color="red";

result.innerHTML="Please enter your name";

return;

}

if(email===""){

result.style.color="red";

result.innerHTML="Please enter your email";

return;

}

if(!email.match(emailPattern)){

result.style.color="red";

result.innerHTML="Invalid Email";

return;

}

if(phone===""){

result.style.color="red";

result.innerHTML="Please enter your phone number";

return;

}

if(phone.length!=10){

result.style.color="red";

result.innerHTML="Phone number should be 10 digits";

return;

}

if(message===""){

result.style.color="red";

result.innerHTML="Please enter your message";

return;

}

result.style.color="green";

result.innerHTML="Form Submitted Successfully!";
});
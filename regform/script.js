document.getElementById("myForm").addEventListener('submit',function(e) {
e.preventDefault();
let firstname=document.getElementById("First name").value;
let lastname=document.getElementById("Last name").value;
let email=document.getElementById("Email").value;
let phone=document.getElementById("Contact number").value;
let password=document.getElementById("Password").value;
let errors=[];
if(firstname === " ") {
errors.push("Enter a valid name");
}
if(lastname === " ") {
errors.push("Enter a valid name");
}

if(email === " " || !email.includes('@')) {
errors.push("Enter a valid email");
}

if(phone.length !== 10) {
errors.push("contact number must be 10 digits")
}

if(password.length < 7) {
errors.push("Password must be seven characters")
}
if(errors.length>0) {
document.getElementById("msg").style.color="red";
document.getElementById("msg").innerHTML=errors.join("<br>")
} else {
document.getElementById("msg").style.color="green";
document.getElementById("msg").textcontent="Registration successful";
}
});
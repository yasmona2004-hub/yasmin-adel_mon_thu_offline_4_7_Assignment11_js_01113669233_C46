var signUPname=document.getElementById("signUPname")
var Email=document.getElementById("Email")
var Password=document.getElementById("Password")
var signupBtn=document.getElementById("signupBtn");
var Logout=document.getElementById('Logout');
var login=document.getElementById('login');
if(localStorage.getItem('user')!=null){
var userList=JSON.parse(localStorage.getItem('user'))
}else{
    userList=[]
}
if(login){
    login.addEventListener('click',function(){
    
    var match=false
   for(var i=0;i<userList.length;i++){
    if(userList[i].email==Email.value&&userList[i].password==Password.value){
        localStorage.setItem('currentuser',JSON.stringify(userList[i]))
        match=true;
        window.location.href='home.html'
        break
    }
    
   }if(!match){
        document.getElementById('msg').classList.remove('d-none')
    }

})
}
var currentuser=JSON.parse(localStorage.getItem('currentuser'));
var homePage=window.location.pathname.includes('home.html');
if(homePage){
if(!currentuser ){
     window.location.href = 'login.html';
}else{
document.getElementById('username').innerHTML=currentuser.name;
}
}





if(signupBtn){
signupBtn.addEventListener('click',function(e){
    console.log('hello')
function AddUser(){
    if(validateForm(signUPname)&&validateForm(Email)&&validateForm(Password)){
    var existemail=false
    for(var i=0;i<userList.length;i++){
        if(userList[i].email==Email.value){
        existemail=true;
        break
        }
    }if(existemail){
    document.getElementById('exist').classList.remove('d-none')
    return;
    }
var user={
    name:document.getElementById("signUPname").value ,
    email:document.getElementById("Email").value,
    password:document.getElementById("Password").value,
};
userList.push(user)
localStorage.setItem('user',JSON.stringify(userList))

clearInput()
window.location.href='login.html'

}else{
     document.getElementById('alert').classList.remove('d-none')
}

    }    
AddUser()
})
}
function clearInput(){
    signUPname.value=null;
    Email.value=null;
    Password.value=null;
    signUPname.classList.remove('is-invalid','is-valid')   
    Email.classList.remove('is-invalid','is-valid') 
    Password.classList.remove('is-invalid','is-valid') 
}
function validateForm(element){
    var regex={
        signUPname: /^[a-zA-Z]+$/   ,
        Email:  /^[a-zA-Z\d\.]+@[a-zA-Z\d]+\.[a-zA-Z]{2,}$/  ,
        Password:/^(?=.*[A-Z])(?=.*\d).{6}$/ ,
    }
    if(regex[element.id].test(element.value)){
    element.classList.add('is-valid');
    element.classList.remove('is-invalid')
    return true
    }else{
        element.classList.add('is-invalid');
        element.classList.remove('is-valid')
    }return false
}

if(Logout){
    Logout.addEventListener('click',function(){
        window.location.href='login.html'
    })
}

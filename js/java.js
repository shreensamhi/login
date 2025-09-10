var nameUser = document.getElementById("nameUser");
var emailUser = document.getElementById("emailUser");
var passwordUser = document.getElementById("passwordUser");
var error = document.getElementById("error");
var btn = document.getElementById("btn");
var sign = document.getElementById("sign");
var pageLogin = document.getElementById("pageLogin");
var login = document.getElementById("login");
var welcome = document.getElementById("welcome");
var usersList;
if (localStorage.getItem("users") != null) {
  usersList = JSON.parse(localStorage.getItem("users"));
} else {
  usersList = [];
}


window.onload = function () {
  logInPage();
};

function signUpPage() {
  nameUser.classList.remove("d-none");
  sign.innerHTML = `You have an account? <span onclick="logInPage()">Sign In</span>`;
  btn.innerHTML = `Sign Up`;
  btn.onclick = signUp; 
  clearForm()
}

function logInPage() {
  if(login.classList == "d-none"){
    pageLogin.classList.add("d-none");
    login.classList.remove("d-none");
    clearForm()
  }
  else{
  nameUser.classList.add("d-none");
  sign.innerHTML = `Don’t have an account? <span onclick="signUpPage()">Sign Up</span>`;
  btn.innerHTML = `Login`;
  btn.onclick = logIn; 
  clearForm()
  }

}

function signUp() {
  if(validateForm(nameUser)&&validateForm(emailUser)&&validateForm(passwordUser)){
    var user = {
    name: nameUser.value,
    email: emailUser.value,
    password: passwordUser.value
  };
  var emailExists = false;
  for (var i = 0; i < usersList.length; i++) {
    if (user.email === usersList[i].email) {
      emailExists = true;
      break; 
    }
  }

  if (emailExists) {
    error.innerHTML = `Email already exists`;
    error.classList.remove("d-none");
    error.classList.add("text-danger");
  } else {
    usersList.push(user);
    localStorage.setItem("users", JSON.stringify(usersList));
    error.innerHTML = `Success`;
    error.classList.remove("d-none");
    error.classList.remove("text-danger");
    error.classList.add("text-success");
  }
  }
}


function logIn() {
  var user = {
    email: emailUser.value,
    password: passwordUser.value
  };
  var exist = false;
  var currentUser = null;

  for (var i = 0; i < usersList.length; i++) {
    if (user.email == usersList[i].email && user.password == usersList[i].password) {
      exist = true;
      currentUser = usersList[i];
      break;
    }
  }
  if (exist) {
    pageLogin.classList.remove("d-none");
    login.classList.add("d-none");
    welcome.innerHTML = `Welcome ${currentUser.name}`;
  } else {
    error.innerHTML = `Incorrect email or password`;
    error.classList.remove("d-none");
    error.classList.add("text-danger");
  }
}


function clearForm(){
  nameUser.value = null;
  emailUser.value = null;
  passwordUser.value = null;
  error.innerHTML = ''
}

function validateForm(e){
  var regex ={
    nameUser : /^[A-Z][\w]{3,10}\s?\w{0,10}$/,
    emailUser : /^.+@(gmail|yahoo)\.[a-z]{2,3}$/,
    passwordUser : /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/
  }
  if(regex[e.id].test(e.value)){
    e.nextElementSibling.classList.add('d-none');
    return true;
  }
  else{
    e.nextElementSibling.classList.remove('d-none');
    return false;
  }
}
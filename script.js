// LOGIN FUNCTION

function login() {

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(email === "" || password === ""){

    document.getElementById("message").innerHTML =
    "Please fill all fields";

  } else {

    document.getElementById("message").innerHTML =
    "Login Successful";

  }
}

// LOGOUT FUNCTION

function logout(){

  document.getElementById("message").innerHTML =
  "Logged Out Successfully";

  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}

// SEARCH MEDICINE

function searchMedicine(){

  let medicine =
  document.getElementById("medicineSearch").value;

  if(medicine === ""){

    alert("Enter medicine name");

  } else {

    alert(medicine + " is available in stock");

  }
}

// DISEASE PREDICTOR

function predictDisease(){

  let symptom =
  prompt("Enter your symptom");

  if(symptom){

    alert("Possible disease prediction: Viral Fever");

  }
}
function validateForm() { 
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    if(username === "" || password ===""){
        errorMsg.innerText = "required";
        return false;
    }

 if(password.length < 6 ){
    errorMsg.innerText ="password must be at least 6 character";
    return false;
 }
  alert("login successful");
  return true;
}
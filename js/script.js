function toggleTheme(){
    document.body.classList.toggle("dark-mode");
}

function showMessage(){
    document.getElementById("msg").innerHTML =
    "Mesajınız gönderildi!";
    return false;
}
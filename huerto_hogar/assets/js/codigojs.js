let flag=true;
function pass() {
    if (flag) {
        document.getElementById("password").type = "password";
        document.getElementById("pass-icon").src = "../images/bloq.png";
        flag = false;
    }   else {
            document.getElementById("password").type = "text";
            document.getElementById("pass-icon").src = "../images/ojo.png";
            flag = true;
        }
    
}
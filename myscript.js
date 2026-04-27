function DarkMode()
{
    document.getElementsByTagName("body")[0].style.background = "#1C0770";
    document.getElementById("myheaderj").style.background = "#1C0770";
    document.getElementById("Des").style.color="#F2EAE0";
    document.getElementById("Title").style.color="#F2EAE0";
    document.getElementsByClassName("framed-text")[0].style.color="#F2EAE0";
    document.getElementsByClassName("navbar-menu")[0].style.background = "#091413";
    document.getElementsByClassName("footerbar")[0].style.background = "#1C0770";
    document.getElementById("tf").style.color = "#F2EAE0";

}
function whiteMode() {
    document.body.style.background = "#F5F5F5";
    document.getElementById("Des").style.color="#021A54";
    document.getElementById("myheaderj").style.background = "#F2EAE0";
    document.getElementById("Title").style.color="black";
    document.getElementsByClassName("framed-text")[0].style.color="#333";
    document.getElementsByClassName("navbar-menu")[0].style.background = "red";
    document.getElementsByClassName("footerbar")[0].style.background = "#F2EAE0";
    document.getElementById("tf").style.color = "black";
}
function login() {
    const u = document.getElementById("u").value;
    const p = document.getElementById("p").value;

    const eu = "YWRtaW4=";      
    const ep = "c3RhZ2Ux";       

    if (u === atob(eu) && p === atob(ep)) {
        window.location.href = "dass.html";
    } else {
        document.getElementById("msg").innerText =
            "Wrong credentials";
    }
}

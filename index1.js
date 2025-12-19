function check() {
    const k = document.getElementById("key").value;

    
    const fake1 = atob("ZmxhZ3tmYWtlX29uZX0=");
    const fake2 = atob("ZmxhZ3tmYWtlX3R3b30=");
    const fake3 = atob("ZmxhZ3tmYWtlX3RocmVlfQ==");
    const fake4 = "flag{not_the_real_one}";
    const fake5 = atob("bm90X3RoZV9mbGFn");

    console.log(fake1);
    console.log(fake2);
    console.log(fake3);
    console.log(fake4);
    console.log(fake5);
    const data = [
        "Mjp5ZWtfaHRp",
        "Z2ly"
    ];

    const real =
        atob(data.join(""))
        .split("")
        .reverse()
        .join("");

    if (k === real) {
        window.location.href = "fail.html";
    } else {
        document.getElementById("msg").innerText =
            "Wrong key";
    }
}

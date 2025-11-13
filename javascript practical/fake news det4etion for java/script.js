function checkNews() {
    let text = document.getElementById("newsInput").value.toLowerCase();

    let fakeKeywords = [
        "free money",
        "miracle",
        "guaranteed profit",
        "lottery",
        "click here",
        "share this",
        "breaking news",
        "100 percent true",
        "secret leaked",
        "government hiding this",
        "viral video",
        "only today offer"
    ];

    let fake = false;

    fakeKeywords.forEach(word => {
        if(text.includes(word)){
            fake = true;
        }
    });

    if(fake){
        document.getElementById("result").innerHTML = "Result: This news looks FAKE!";
        document.getElementById("result").style.color = "#d62b2b";
    } else {
        document.getElementById("result").innerHTML = "Result: This news looks REAL.";
        document.getElementById("result").style.color = "#00997a";
    }
}

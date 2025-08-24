// Login button functionality
document.getElementById("LoginButton")
    .addEventListener("click", function (e) {
        e.preventDefault()
        const mobileNumber = 11944709984
        const pinNumber = 8305

        const mobileNumberValue = document.getElementById
            ("mobile-number").value
        const mobileNUmberValueConverted = parseInt
            (mobileNumberValue)

        const pinNumberValue = document.getElementById
            ("pin-number").value
        const pinNumberValueConverted = parseInt
            (pinNumberValue)
        console.log(mobileNUmberValueConverted,
            pinNumberValueConverted
        );

        if (mobileNUmberValueConverted === mobileNumber
            &&
            pinNumberValueConverted === pinNumber) {
            window.location.href = "./home.html"
        }
        else {
            alert("Increat password");
        }

    })


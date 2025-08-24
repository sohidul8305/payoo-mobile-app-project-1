const validpin = 1234


document.getElementById("add-money-btn")
    .addEventListener("click", function (e) {
        e.preventDefault()
        const bank = document.getElementById("bank").value
        const accountNumber = document.getElementById("account-number").value
        const amount = parseInt(document.getElementById("add-ammount").value)
        const pin = parseInt(document.getElementById("add-pin").value)
        const availableBalance = parseInt(document.getElementById("available-balance").innerText)
        console.log(amount, availableBalance)

        if (accountNumber.length < 11) {
            alert("please provide valid account number")
            return;
        }
        if (pin !== validpin) {
            alert("please provide valid pin number")
            return;
        }


        const totalNewAvailableBalance = amount + availableBalance
        document.getElementById("available-balance")
            .innerText = totalNewAvailableBalance


    })

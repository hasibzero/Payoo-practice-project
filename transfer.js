document.getElementById("transfer-btn").addEventListener("click", function () {
    const transferNumber = getValueFromElement("TransferNum");

    if (transferNumber.length != 11) {
        alert("invalid number nigga");
        return;
    }

        const amount = document.getElementById("TransferAmount");
        const transferAmount = amount.value;

//    balance
    const currentBalance = getBalance();
    const newbalance = currentBalance-Number(transferAmount);

    if (newbalance<0 || newbalance=="0") {
        alert("you are gay, write correct amount");
        return;
    }
    const pin = getValueFromElement("TransferPin");
    if (pin==="1111") {
        alert("successful cashout nigga");
        setBalance(newbalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200 bg-white rounded-2xl">
        Transferred tk.${transferAmount} success to ${transferNumber} at ${new Date()}
        </div>
        `
        history.append(newHistory);

    }else{
        alert("Invalid pin nigga");
        return;
    }
})

document.getElementById("cashout-btn").addEventListener("click", function () {
    const cashoutNumber = getValueFromElement("AgentInput");

    if (cashoutNumber.length != 11) {
        alert("invalid number nigga");
        return;
    }

        const amount = document.getElementById("amountInput");
        const cashoutAmount = amount.value;

//    balance
    const currentBalance = getBalance();
    const newbalance = currentBalance-Number(cashoutAmount);

    if (newbalance<0 || newbalance=="0") {
        alert("you are gay, write correct amount");
        return;
    }
    const pin = getValueFromElement("InputPin");
    if (pin==="1111") {
        alert("successful cashout nigga");
        setBalance(newbalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200 bg-white rounded-2xl">
        cashout tk.${cashoutAmount} success to ${cashoutNumber} at ${new Date()}
        </div>
        `
        history.append(newHistory);

    }else{
        alert("Invalid pin nigga");
        return;
    }
})




// document.getElementById("cashout-btn").addEventListener("click", function () {
//     const agentNum = document.getElementById("AgentInput")
//     const cashoutNum = agentNum.value;
//     const pinInput = document.getElementById("InputPin");
//     const getPin =pinInput.value;
//     const outAmount = document.getElementById("amountInput");
//     const getAmount = outAmount.value;
//     console.log(getAmount , getPin, cashoutNum)

//     const balanceElement = document.getElementById("balance")
//     const balance = balanceElement.innerText;
//     const newBalance = Number(balance) - Number(getAmount);



//     if (cashoutNum.length!=="11" && getPin !=="1111" && getAmount =="0" && getAmount < "0" && newBalance < 0) {
//         alert('unsuccessful cashout')
//         return;
//     } else {
        
//         alert(`cashout tk ${getAmount} success to ${cashoutNum}`);
//         balanceElement.innerText = newBalance;
//     }
// })
// console.log('hello')
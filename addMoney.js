document.getElementById("addmoney-btn").addEventListener("click", function () {
    const bankAcc = getValueFromElement("add-money-bank");
    if (bankAcc=="Select Bank") {
        alert("why are u gay, select a bank");
        return;
    }

    const accNum = getValueFromElement("accNumber");
    if (accNum.length!=11) {
        alert("invalid acc Num nigga");
        return;
    }

    const amount = getValueFromElement("addMoneyAmount");
    const currentBalance = getBalance();
    const newBalance = currentBalance+Number(amount);
    
    const pin = getValueFromElement("addMoneyPin");
    if (pin=="1111") {
        alert("congratulation nigga success!");
        setBalance(newBalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200 bg-white rounded-2xl">
        add money tk${amount} success from ${bankAcc}, acc-no ${accNum}, at ${new Date()}
        </div>
        `
        history.append(newHistory);
    } else{
        alert("invalid pin nigga");
        return;
    }
})
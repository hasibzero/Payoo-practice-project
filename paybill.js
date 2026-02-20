document.getElementById("bill-btn").addEventListener("click", function () {
    const billAcc = getValueFromElement("bill");
    if (billAcc=="Select Bank") {
        alert("why are u gay, select a biller");
        return;
    }

    const accNum = getValueFromElement("billNumber");
    if (accNum.length!=11) {
        alert("invalid acc Num nigga");
        return;
    }

    const amount = getValueFromElement("billAmount");
    const currentBalance = getBalance();
    const newBalance = currentBalance-Number(amount);
    
    const pin = getValueFromElement("billPin");
    if (pin=="1111") {
        alert("congratulation nigga success!");
        setBalance(newBalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200 bg-white rounded-2xl">
        Bill paid tk${amount} success to${billAcc} at ${new Date()}
        </div>
        `
        history.append(newHistory);
    } else{
        alert("invalid pin nigga");
        return;
    }
})
document.getElementById("bonus-btn").addEventListener("click", function () {
    const getCoupon = document.getElementById("couponCode");
    const coupon = getCoupon.value;
    const balance = getBalance()
    if (coupon==='1111') {
        const newBalance = Number(balance) + 100;
        setBalance(newBalance) ;
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200 bg-white rounded-2xl">
        Bonus claimed tk.100 by code ${coupon} at ${new Date()}
        </div>
        `
        history.append(newHistory);

    }
    else{
        alert(`coupon code ${coupon} is not valid `);
        return;

    }
})
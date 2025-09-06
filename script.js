function calculate() {
    const amount = parseInt(document.getElementById('amount').value);

    if (isNaN(amount) || amount < 50) {
        alert("يرجى إدخال مبلغ صحيح لا يقل عن 50");
        return;
    }

    let twoHundredCount = Math.floor(amount / 200);
    let remainder = amount % 200;

    let oneHundredCount = Math.floor(remainder / 100);
    remainder = remainder % 100;

    let fiftyCount = Math.floor(remainder / 50);
    remainder = remainder % 50;

    if (remainder !== 0) {
        alert("المبلغ يجب أن يكون من مضاعفات 50 ");
        return;
    }

    document.getElementById('twoHundred').textContent = twoHundredCount;
    document.getElementById('oneHundred').textContent = oneHundredCount;
    document.getElementById('fifty').textContent = fiftyCount;

    const totalAmount = (twoHundredCount * 200) + (oneHundredCount * 100) + (fiftyCount * 50);
    document.getElementById('total').textContent = `المبلغ الإجمالي: ${totalAmount} `;

    document.getElementById('result').style.display = 'block';
}


window.onload = calculate;

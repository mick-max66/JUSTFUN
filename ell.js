let correctPin = "1234";
  let balance = 10000;
  let attempts = 0;
  const maxAttempts = 3;

  function checkPin() {
    const enteredPinq12 = document.getElementById("pinInput").value;

    if (enteredPin === correctPin) {
      document.getElementById("message").innerText = "PIN correct. Welcome!";
      document.getElementById("pinForm").style.display = "none";
      document.getElementById("withdrawForm").style.display = "block";
    } else {
      attempts++;
      if (attempts >= maxAttempts) {
        document.getElementById("message").innerText = "Card blocked! Too many wrong tries.";
        document.getElementById("pinInput").disabled = true;  
        document.getElementById("pinInput").classList.add("blocked");
      } else {
        document.getElementById("message").innerText = `Incorrect PIN. You have ${maxAttempts - attempts} attempt(s) left.`;
      }
    }
  }
  function withdrawMoney() {
    const amount = Number(document.getElementById("amountInput").value);

    if (amount <= 0) {
      document.getElementById("message").innerText = "Enter a valid amount.";
    } else if (amount > balance) {
      document.getElementById("message").innerText = "Insufficient balance.";
    } else {
      balance -= amount;
      document.getElementById("message").innerText = `You withdrew #${amount}. Remaining balance: #${balance}.`;
    }
  }
  function checkBalance() {
    document.getElementById("message").innerText = `Current balance: ₦${balance}.`;
  }

let currentUser;
const expenseList = document.getElementById("expenseList");
const totalEl = document.getElementById("total");

// Auth protection
auth.onAuthStateChanged(user => {
  if (!user) {
    window.location.href = "index.html";
  } else {
    currentUser = user;
    loadExpenses();
  }
});

// ADD EXPENSE
async function addExpense() {
  const date = document.getElementById("date").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const payment = document.getElementById("payment").value;
  const description = document.getElementById("description").value || "";
  const receiptFile = document.getElementById("receipt").files[0];

  if (!date || !amount || !category || !payment) {
    alert("Please fill all required fields");
    return;
  }

  let receiptUrl = "";

  try {
    if (receiptFile) {
      const storageRef = storage.ref(
        `receipts/${currentUser.uid}/${Date.now()}_${receiptFile.name}`
      );
      await storageRef.put(receiptFile);
      receiptUrl = await storageRef.getDownloadURL();
    }

    await db.collection("expenses").add({
      uid: currentUser.uid,
      date,
      amount: Number(amount),
      category,
      payment,
      description,
      receiptUrl,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    clearFields();
    loadExpenses(); // immediately reload list & total

  } catch (err) {
    console.error(err);
    alert("Error adding expense");
  }
}

// LOAD EXPENSES + TOTAL
async function loadExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  const snapshot = await db
    .collection("expenses")
    .where("uid", "==", currentUser.uid)
    .get();

  snapshot.forEach(doc => {
    const data = doc.data();
    total += Number(data.amount);

    const li = document.createElement("li");
    li.className = "expense-item";

    li.innerHTML = `
      <div class="expense-info">
        <div class="expense-top">₹${data.amount} | ${data.category}</div>
        <div>${data.payment}${data.description ? " | " + data.description : ""}</div>
        ${data.receiptUrl ? `<a href="${data.receiptUrl}" target="_blank">Receipt</a>` : ""}
      </div>
      <button class="delete-btn" onclick="deleteExpense('${doc.id}')">❌</button>
    `;

    expenseList.appendChild(li);
  });

  totalEl.innerText = total;
}

// DELETE EXPENSE
async function deleteExpense(id) {
  await db.collection("expenses").doc(id).delete();
  loadExpenses(); // reload after delete
}

// LOGOUT
function logout() {
  auth.signOut().then(() => {
    window.location.href = "index.html";
  });
}

// CLEAR FORM
function clearFields() {
  document.getElementById("date").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("payment").value = "";
  document.getElementById("description").value = "";
  document.getElementById("receipt").value = "";
}

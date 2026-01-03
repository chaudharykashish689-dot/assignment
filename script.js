let productData = [
  { name: "Laptop", price: 50000, category: "Electronics", stock: 10 },
  { name: "Mobile", price: 20000, category: "Electronics", stock: 5 }
];

let tableView = true;
let searchTimeout;

function showProducts(data = productData) {
  let box = document.getElementById("list");
  box.innerHTML = "";

  if (tableView) {
    let html = "<table><tr><th>Name</th><th>Price</th><th>Category</th></tr>";
    data.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>${item.category}</td>
      </tr>`;
    });
    html += "</table>";
    box.innerHTML = html;
  } else {
    data.forEach(item => {
      box.innerHTML += `<div class="card">
        <b>${item.name}</b><br>
        Price: ₹${item.price}<br>
        ${item.category}
      </div>`;
    });
  }
}

function changeView() {
  tableView = !tableView;
  showProducts();
}

function addNewProduct(e) {
  e.preventDefault();

  let newItem = {
    name: pname.value,
    price: pprice.value,
    category: pcategory.value,
    stock: pstock.value,
    desc: pdesc.value
  };

  productData.push(newItem);
  e.target.reset();
  showProducts();
}

searchBox.onkeyup = function () {
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    let value = searchBox.value.toLowerCase();
    let filtered = productData.filter(p =>
      p.name.toLowerCase().includes(value)
    );
    showProducts(filtered);
  }, 500);
};

showProducts();
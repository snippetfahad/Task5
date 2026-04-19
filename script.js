

        list.appendChild(li);
    };
}

function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value;

    if (task === "") return;

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

window.onload = displayTasks;


// ================= PRODUCT FILTER =================

let products = [
    { name: "Laptop", category: "electronics" },
    { name: "Mobile", category: "electronics" },
    { name: "Shirt", category: "clothing" },
    { name: "Jeans", category: "clothing" }
];

function displayProducts(list) {

    let container = document.getElementById("productList");

    container.innerHTML = "";

    list.forEach(product => {

        let div = document.createElement("div");

        div.className = "product";

        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
        `;

        container.appendChild(div);
    });
}

function filterProducts() {

    let search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let category = document
        .getElementById("categoryFilter")
        .value;

    let filtered = products.filter(product => {

        let matchName = product.name
            .toLowerCase()
            .includes(search);

        let matchCategory =
            category === "all" ||
            product.category === category;

        return matchName && matchCategory;
    });

    displayProducts(filtered);
}


displayProducts(products);

// Get saved items from localStorage
let bagItems = JSON.parse(localStorage.getItem("bagItems")) || [];

// Calculate total number of items
function updateBagCount()
{
    let count = bagItems.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("#bag-count").forEach(function(element)
    {
        element.textContent = count;
    });
}

// Save bag items
function saveBag()
{
    localStorage.setItem("bagItems", JSON.stringify(bagItems));
    updateBagCount();
}

// Display items on the bag page
function displayBag()
{
    const bagContainer = document.querySelector("#bag-items");

    if (!bagContainer)
    {
        return;
    }

    bagContainer.innerHTML = "";

    const totalElement = document.querySelector("#bag-total");

    if (bagItems.length === 0)
    {
        bagContainer.innerHTML = `
            <div class="empty-bag">
                <h3>Your bag is empty</h3>
                <p>Looks like you haven't added anything yet.</p>
                <a href="index.html" class="btn shop-button">Continue Shopping</a>
            </div>
        `;

        totalElement.textContent = "$0.00";
        return;
    }

    let total = 0;

    bagItems.forEach(function(item, index)
    {
        total += item.price * item.quantity;

        bagContainer.innerHTML += `
            <div class="bag-item">
                <div class="bag-item-info">
                    <h5>${item.name}</h5>
                    <p>$${item.price.toFixed(2)} each</p>
                </div>

                <div class="bag-item-actions">
                    <button class="quantity-button" data-action="decrease" data-index="${index}">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-button" data-action="increase" data-index="${index}">+</button>
                    <button class="remove-button" data-action="remove" data-index="${index}">Remove</button>
                </div>

                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
        `;
    });

    totalElement.textContent = "$" + total.toFixed(2);
}

// Add products to the bag
document.addEventListener("click", function(event)
{
    const button = event.target.closest(".add-to-bag");

    if (button)
    {
        const productName = button.dataset.product;
        const productCard = button.closest(".product-card");

        // Find the product price inside its card
        const priceText = productCard ? productCard.innerText.match(/\$\s*(\d+(?:\.\d{1,2})?)/) : null;
        const price = priceText ? Number(priceText[1]) : 0;

        const existingItem = bagItems.find(item => item.name === productName);

        if (existingItem)
        {
            existingItem.quantity++;
        }
        else
        {
            bagItems.push({
                name: productName,
                price: price,
                quantity: 1
            });
        }

        saveBag();
        alert(productName + " has been added to your bag!");
    }

    // Change quantity or remove an item
    const actionButton = event.target.closest("[data-action]");

    if (actionButton)
    {
        const index = Number(actionButton.dataset.index);
        const action = actionButton.dataset.action;

        if (action === "increase")
        {
            bagItems[index].quantity++;
        }
        else if (action === "decrease")
        {
            bagItems[index].quantity--;

            if (bagItems[index].quantity <= 0)
            {
                bagItems.splice(index, 1);
            }
        }
        else if (action === "remove")
        {
            bagItems.splice(index, 1);
        }

        saveBag();
        displayBag();
    }
});

// Update the page when it loads
updateBagCount();
displayBag();

// Place an order
document.addEventListener("click", function(event)
{
    if (event.target.id === "place-order")
    {
        if (bagItems.length === 0)
        {
            alert("Your bag is empty!");
            return;
        }

        let total = bagItems.reduce(function(sum, item)
        {
            return sum + item.price * item.quantity;
        }, 0);

        alert("Your order has been placed successfully!\nTotal: $" + total.toFixed(2));

        // Clear the bag after placing the order
        bagItems = [];

        saveBag();
        displayBag();
    }
});

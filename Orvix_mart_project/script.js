
function buyProduct(productName, price)
{
    
    var quantity = prompt("Enter the quantity of " + productName + ":");

    if (quantity == null)
    {
        alert("Shopping Cancelled!");
        return;
    }
     quantity = Number(quantity);

    if (quantity <= 0 || isNaN(quantity))
    {
        alert("Please enter a valid quantity!");
        return;
    }

    var total = price * quantity;

    alert(
        "Product: " + productName +
        "\nQuantity: " + quantity +
        "\nTotal Price: ₹" + total
    );

    var answer = confirm("Do you want to order it?");

    if (answer == false)
    {
        alert("Your order is cancelled!");
        return;
    }

    var customer = prompt("Enter your name:");

    if (customer == null)
    {
        alert("Your order is cancelled!");
        return;
    }

    if (customer.trim() == "")
    {
        alert("Please enter your name!");
        return;
    }

    document.querySelector(".summary").innerHTML =
        "Order Summary" +
        "<p>Customer: " + customer + "</p>" +
        "<p>Product: " + productName + "</p>" +
        "<p>Price: ₹" + price + "</p>" +
        "<p>Quantity: " + quantity + "</p>" +
        "<h3>Total: ₹" + total + "</h3>" +
        "<h3>Order Placed Successfully!</h3>" +
        "<h3>Thank You for Shopping!!!</h3>";

    alert("Your order is placed successfully!");
}

function buyNow1()
{
    buyProduct("Laptop", 50000);
}
function buyNow2()
{
    buyProduct("Headphones", 2000);
}
function buyNow3()
{
    buyProduct("Bluetooth Speaker", 1500);
}
function buyNow4()
{
    buyProduct("T-Shirt", 500);
}
function buyNow5()
{
    buyProduct("Jeans", 1200);
}
function buyNow6()
{
    buyProduct("Shoes", 2000);
}
function buyNow7()
{
    buyProduct("Table Lamp", 800);
}
function buyNow8()
{
    buyProduct("Wall Clock", 700);
}
function buyNow9()
{
    buyProduct("Desk Organizer", 400);
}

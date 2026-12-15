const foodArr =[
    {
        id:1,
        name:"Burger",
        category:"burger",
        price:149,
        image:"./assets/images/burger.jpeg",
        description:"Cheese Burger"
    },
    {
        id:2,
        name:"Pizza",
        category: "pizza",
        price: 199,
        image: "./assets/images/pizza.jpeg",
        description: "Loaded Cheese Pizza"
    },
    {
        id:3,
        name:"Sandwich",
        category:"sandwich",
        price:99,
        image: "./assets/images/sandwich.jpeg",
        description:"Grilled Cheese Sandwitch"
    },
    {
        id:4,
        name:"Cold Coffee",
        category:"drinks",
        price:120,
        image: "./assets/images/coldCoffe.jpeg",
        description:"Chilled Creamy Cold Coffe"
    },
    {
        id:5,
        name:"Lemon Mint",
        category:"drinks",
        price:50,
        image: "./assets/images/drink.jpeg",
        description:"Fresh Lemon Mint Cooler"
    }
];

const foodGrid = document.querySelector("#foodGrid");

foodArr.forEach((item)=>{
    let foodCard = document.createElement("div");
    foodCard.classList.add("food-card");

    let foodImage= document.createElement("img");
    foodImage.src=item.image;
    foodImage.classList.add("food-card__image");

    foodCard.append(foodImage);
    // foodGrid.append(foodCard);

    let foodContain = document.createElement("div");
    foodContain.classList.add("food-card_content");
    foodCard.append(foodContain);

    let foodName = document.createElement("h3");
    foodName.textContent=item.name;
    foodContain.append(foodName);

    let foodDescription = document.createElement("p");
    foodDescription.textContent=item.description;
    foodDescription.classList.add("food-card_description"); // add style with adding class name
    foodContain.append(foodDescription);

    let foodPrice = document.createElement("span");
    foodPrice.textContent="₹ "+ item.price;
    foodPrice.classList.add("food-card_price");
    
    let foodBottom = document.createElement("div");
    foodBottom.classList.add("food-card_bottom");
    foodContain.append(foodBottom);
    foodBottom.append(foodPrice);


    foodGrid.append(foodCard);

    const addCartBtn = document.createElement("button");
    addCartBtn.textContent="Add to Cart";
    addCartBtn.classList.add("add-cart-btn");
    foodBottom.append(addCartBtn);

    addCartBtn.addEventListener("click", ()=>{
        cartArr.unshift(item);

        const subTotal = cartArr.reduce((total,item)=>{
            return total+item.price;
        },0); // Calculate the updated cart subtotal after adding a new item.
        subtotalElement.textContent=`${subTotal}`;

        //Update the cart badge with the total number of items.
        cartCountElement.textContent = cartArr.length;

        let cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        //Remove the empty cart message when the first item is added
        let emptyMessage = cartItemsContainer.querySelector(".cart-empty");
        if(emptyMessage){
            emptyMessage.remove();
        }

        cartItemsContainer.append(cartItem);

        let cartItemName = document.createElement("h4");
        cartItemName.textContent=item.name;
        cartItem.append(cartItemName)

        let cartItemPrice =document.createElement("span");
        cartItemPrice.textContent="₹ "+ item.price;
        cartItem.append(cartItemPrice)
    })
    
});

const cartArr=[];
const cartItemsContainer = document.querySelector("#cartItems");

const subtotalElement = document.querySelector("#subtotal"); 
const cartCountElement = document.querySelector("#cartCount");





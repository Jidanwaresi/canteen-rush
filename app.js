const foodArr = [
  {
    id: "001",
    name: "Cheese Burger",
    category: "burger",
    mealTime: "snacks",
    isVeg: false,
    variants: [],
    tags:[],
    available: true,
    price: 129,
    image: "./assets/images/Burger/Cheese_Burger.jpeg",
    description: "A juicy burger with melted cheese, fresh vegetables, and creamy sauce.",
  },
  {
    id: "002",
    name: "Loaded Cheese Pizza",
    category: "pizza",
    mealTime: "snacks",
    isVeg: false,
    variants: [],
    tags:[],
    available:true,
    price: 199,
    image: "./assets/images/Pizza/Loaded_Cheese_pizza.jpeg",
    description: "A delicious pizza generously topped with melted cheese for a rich and creamy flavour.",
  },
  {
    id: "003",
    name: "Grilled Cheese Sandwich",
    category: "snacks",
    mealTime:"snacks",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 89,
    image: "./assets/images/Snacks/sandwich.jpeg",
    description: "A delicious sandwich filled with melted cheese and fresh vegetables. Grilled until golden and crispy for a satisfying snack.",
  },
  {
    id: "004",
    name: "Cold Coffee",
    category: "drinks",
    mealTime:"snacks",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 120,
    image: "./assets/images/Drinks/coldCoffe.jpeg",
    description: "A chilled coffee blended with creamy milk and rich coffee flavour.",
  },
  {
    id: "005",
    name: "Lemon Mint",
    category: "drinks",
    mealTime:"snacks",
    isVeg:true,
    variants:[],
    tags:[],
    available:true,
    price: 49,
    image: "./assets/images/Drinks/Lemon_Mint.jpeg",
    description: "A refreshing blend of fresh lemon, mint leaves, and chilled soda.",
  },

  {
    id: "006",
    name: "Aloo Tikki Burger",
    category: "burger",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available: true,
    price: 79,
    image: "./assets/images/Burger/Aloo_Tikki_Burger.jpeg",
    description: "A crispy spiced potato patty served in a soft bun with fresh vegetables and creamy sauce.",
    
  },
  {
    id: "007",
    name: "Chicken Burger",
    category: "burger",
    mealTime: "snacks",
    isVeg: false,
    variants: [],
    tags:[],
    available: true,
    price: 159,
    image: "./assets/images/Burger/Chicken_Burger.jpeg",
    description: "A flavourful chicken patty layered with fresh vegetables and signature sauce.",   
  },

  {
    id: "008",
    name: "Paneer Burger",
    category: "burger",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available: true,
    price: 129,
    image: "./assets/images/Burger/Paneer_Burger.jpeg",
    description: "A delicious paneer patty served with fresh vegetables and creamy sauce in a soft bun.",
  },

  {
    id: "009",
    name: "Veg Classic Burger",
    category: "burger",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available: true,
    price: 99,
    image: "./assets/images/Burger/Veg_classic_Burger.jpeg",
    description: "A classic vegetarian burger with a crispy veggie patty, fresh lettuce, and signature sauce.",
    
  },

  {
    id: "010",
    name: "Margherita Pizza",
    category: "pizza",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 149,
    image: "./assets/images/Pizza/Margherita_Pizza.jpeg",
    description: "A classic pizza topped with rich tomato sauce, melted mozzarella, and fresh basil.",
  },

{
    id: "011",
    name: "Farmhouse Pizza",
    category: "pizza",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 219,
    image: "./assets/images/Pizza/Farmhouse_Pizza.jpeg",
    description: "A delicious pizza loaded with fresh onions, capsicum, tomatoes, and melted cheese.",
},

 {
    id: "012",
    name: "Corn & Cheese Pizza",
    category: "pizza",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 179,
    image: "./assets/images/Pizza/Corn_&_Cheese_Pizza.jpeg",
    description: "A tasty pizza topped with sweet corn, creamy cheese, and rich tomato sauce.",
  },

  {
    id: "013",
    name: "Paneer Tikka Pizza",
    category: "pizza",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 229,
    image: "./assets/images/Pizza/Paneer_Tikka_Pizza.jpeg",
    description: "A flavourful pizza topped with spiced paneer tikka, fresh vegetables, and melted cheese.",
  },

  {
    id: "014",
    name: "Mango Shake",
    category: "drinks",
    mealTime:"snacks",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 99,
    image: "./assets/images/Drinks/Mango-Shake.jpeg",
    description: "A refreshing mango shake blended with creamy milk and ripe mangoes.",
  },

  {
    id: "015",
    name: "Oreo Shake",
    category: "drinks",
    mealTime:"snacks",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 119,
    image: "./assets/images/Drinks/Oreo-Shake.jpeg",
    description: "A rich and creamy chocolate cookie shake blended with chilled milk.",
  },

  {
    id: "016",
    name: "Fresh Lime Soda",
    category: "drinks",
    mealTime:"snacks",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 49,
    image: "./assets/images/Drinks/Fresh-Lime-Soda.jpeg",
    description: "A refreshing blend of fresh lemon, mint leaves, and chilled soda.",
  },

  {
    id: "017",
    name: "Masala Chai",
    category: "drinks",
    mealTime:"snacks",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 30,
    image: "./assets/images/Drinks/Masala_Chai.jpeg",
    description: "Traditional Indian tea brewed with aromatic spices, milk, and tea leaves.",
  },

  {
    id: "018",
    name: "Veg Thali",
    category: "lunch",
    mealTime:"lunch",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 129,
    image: "./assets/images/Lunch/Veg-Thali.jpeg",
    description: "A satisfying Indian meal with steamed rice, dal, seasonal vegetables, and flavourful sides.",
  },
  
  {
    id: "019",
    name: "Fish Thali",
    category: "lunch",
    mealTime:"lunch",
    isVeg: false,
    variants:[],
    tags:[],
    available:true,
    price: 149,
    image: "./assets/images/Lunch/Fish-Thali.png",
    description: "A comforting fish thali with steamed rice, delicious fish curry, dal, and fresh sides. Perfect for a satisfying meal.",
  },

  {
    id: "020",
    name: "Veg Fried Rice",
    category: "lunch",
    mealTime:"lunch",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 99,
    image: "./assets/images/Lunch/Veg-Fried-Rice.jpeg",
    description: "A delicious serving of stir-fried rice tossed with fresh vegetables and aromatic spices.",
  },

  {
    id: "021",
    name: "Non-Veg Fried Rice",
    category: "lunch",
    mealTime:"lunch",
    isVeg: false,
    variants:[],
    tags:[],
    available:true,
    price: 169,
    image: "./assets/images/Lunch/Chicken-Fried-rice.png",
    description: "Delicious fried rice tossed with juicy chicken, fresh vegetables, and flavorful spices. A tasty and satisfying meal!",
  },

  {
    id: "022",
    name: "Chicken Biriyani",
    category: "dinner",
    mealTime:"dinner",
    isVeg: false,
    variants:[],
    tags:[],
    available:true,
    price: 129,
    image: "./assets/images/Dinner/Chicken-Biriyani.png",
    description: "Fragrant basmati rice layered with tender chicken and aromatic spices. A delicious and satisfying meal for biryani lovers.",
  },

 {
    id: "023",
    name: "Veg Biriyani",
    category: "dinner",
    mealTime:"dinner",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 99,
    image: "./assets/images/Dinner/Veg-biriyani.png",
    description: "Aromatic basmati rice cooked with fresh vegetables and traditional spices. Served with a rich flavour in every bite.",
  },

  {
    id: "024",
    name: "Egg Fried Rice",
    category: "dinner",
    mealTime:"dinner",
    isVeg: false,
    variants:[],
    tags:[],
    available:true,
    price: 89,
    image: "./assets/images/Dinner/Egg-Fried-Rice.png",
    description: "Flavourful rice stir-fried with scrambled eggs and fresh vegetables. A tasty meal seasoned with mild spices.",
  },

  {
    id: "025",
    name: "Paneer Fried Rice",
    category: "dinner",
    mealTime:"dinner",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 109,
    image: "./assets/images/Dinner/Panner-Fried-Rice.png",
    description: "Delicious fried rice tossed with soft paneer cubes and fresh vegetables. Lightly seasoned for a rich and satisfying taste.",
  },

  {
    id: "026",
    name: "Roti Sabzi",
    category: "dinner",
    mealTime:"dinner",
    isVeg: true,
    variants:[],
    tags:[],
    available:true,
    price: 69,
    image: "./assets/images/Dinner/Roti_sabji.png",
    description: "Soft, freshly made rotis served with delicious seasonal vegetable curry. A simple and wholesome Indian dinner.",
  },

  {
    id: "028",
    name: "Chicken Momo",
    category: "snacks",
    mealTime: "snacks",
    isVeg: false,
    variants: [],
    tags:[],
    available:true,
    price: 99,
    image: "./assets/images/Snacks/chicken_momo.png",
    description: "Delicious steamed dumplings stuffed with juicy minced chicken and aromatic spices. Served with spicy dipping chutney.",
  },

  {
    id: "029",
    name: "Veg Momo",
    category: "snacks",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 59,
    image: "./assets/images/Snacks/Veg_momo.png",
    description: "Soft steamed dumplings filled with a flavourful mixture of fresh vegetables and spices. Served with spicy dipping chutney.",
  },

  {
    id: "030",
    name: "Veg Spring Roll",
    category: "snacks",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 59,
    image: "./assets/images/Snacks/Veg_Spring_Roll.png",
    description: "Crispy rolls filled with a delicious mixture of fresh vegetables and aromatic spices. Served hot with dipping sauce.",
  },

  {
    id: "031",
    name: "Paneer Roll",
    category: "snacks",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 89,
    image: "./assets/images/Snacks/Paneer-Roll.jpeg",
    description: "Soft flatbread filled with spicy paneer, crunchy onions, and fresh vegetables. A delicious and filling snack.",
  },

  {
    id: "032",
    name: "French Fries",
    category: "snacks",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 69,
    image: "./assets/images/Snacks/French_Fries.png",
    description: "Crispy golden potato fries seasoned with mild spices and salt. A perfect snack served hot and fresh.",
  },

  {
    id: "033",
    name: "Samosa",
    category: "snacks",
    mealTime: "snacks",
    isVeg: true,
    variants: [],
    tags:[],
    available:true,
    price: 20,
    image: "./assets/images/Snacks/Samosa.png",
    description: "A crispy golden pastry filled with spiced potatoes and peas. A classic Indian snack served with flavourful chutney.",
  }






];

const foodGrid = document.querySelector("#foodGrid");
const searchInput = document.querySelector("#searchInput"); // select search input to capture user's search query //task 2.1
const emptyMessage = document.querySelector(".cart-empty");

const cartArr = [];
const cartItemsContainer = document.querySelector("#cartItems");

const subtotalElement = document.querySelector("#subtotal");
const cartCountElement = document.querySelector("#cartCount");
const cartTotalElement = document.querySelector("#cartTotal");
const categoryButtons = document.querySelectorAll(".category-btn"); //select all category buttons to capture user;s

// Shared filter states for search and category selection
let searchTerm = "";
let selectedCategory="all"; 


// Renders food cards dynamically from the original or filtered food array.
const renderFoodCards = function (food) {
    foodGrid.innerHTML="";
    
    // Handles empty search or category result
    if(food.length===0){
      let emptyState = document.createElement("p");
      emptyState.textContent="No food found 🙁 ";
      emptyState.classList.add("empty-state");
      foodGrid.append(emptyState);
      return;
    }

    food.forEach((item) => {
    let foodCard = document.createElement("div");
    foodCard.classList.add("food-card");

    let foodImage = document.createElement("img");
    foodImage.src = item.image;
    foodImage.classList.add("food-card__image");

    foodCard.append(foodImage);
    // foodGrid.append(foodCard);

    let foodContain = document.createElement("div");
    foodContain.classList.add("food-card_content");
    foodCard.append(foodContain);

    let foodName = document.createElement("h3");
    foodName.textContent = item.name;
    foodContain.append(foodName);

    let foodDescription = document.createElement("p");
    foodDescription.textContent = item.description;
    foodDescription.classList.add("food-card_description"); // add style with adding class name
    foodContain.append(foodDescription);

    let foodPrice = document.createElement("span");
    foodPrice.textContent = "₹ " + item.price;
    foodPrice.classList.add("food-card_price");

    let foodBottom = document.createElement("div");
    foodBottom.classList.add("food-card_bottom");
    foodContain.append(foodBottom);
    foodBottom.append(foodPrice);

    foodGrid.append(foodCard);

    const addCartBtn = document.createElement("button");
    addCartBtn.textContent = "Add to Cart";
    addCartBtn.classList.add("add-cart-btn");
    foodBottom.append(addCartBtn);

    addCartBtn.addEventListener("click", () => {
      // cartArr.unshift(item);
      let existingCartItem = cartArr.find((existingItem) => {
        return existingItem.id === item.id;
      });

      if (existingCartItem) {
        existingCartItem.quantity++;
        let cartItemElement = cartItemsContainer.querySelector(
          `[data-id="${item.id}"]`,
        );
        let quantityELenment = cartItemElement.querySelector(
          ".cart-item-quantity",
        );
        quantityELenment.textContent = existingCartItem.quantity;
        let cartItemPriceElement =
          cartItemElement.querySelector(".cart-item-price");
        cartItemPriceElement.textContent = `₹${existingCartItem.price * existingCartItem.quantity}`;
      } else {
        let newCartItem = { ...item, quantity: 1 };
        cartArr.push(newCartItem);

        let cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.dataset.id = item.id;

        //Remove the empty cart message when the first item is added
        if (emptyMessage) {
          emptyMessage.remove();
        }
        cartItemsContainer.append(cartItem);

        let cartItemName = document.createElement("h4");
        cartItemName.textContent = item.name;
        cartItem.append(cartItemName);

        let quantityControlContainer = document.createElement("div");
        cartItem.append(quantityControlContainer);

        let decreaseQuantityBtn = document.createElement("button");
        decreaseQuantityBtn.textContent = "-";
        quantityControlContainer.append(decreaseQuantityBtn); //"decrease"
        decreaseQuantityBtn.addEventListener("click", () => {
          if (newCartItem.quantity > 1) {
            newCartItem.quantity--;
            cartItemQuantity.textContent = newCartItem.quantity;
            cartItemPrice.textContent = `₹${newCartItem.price * newCartItem.quantity}`;
          } else {
            let cartItemIndex = cartArr.indexOf(newCartItem);
            cartArr.splice(cartItemIndex, 1);
            cartItem.remove();
            cartCountElement.textContent = cartArr.length;
            if (cartArr.length === 0) {
              cartItemsContainer.append(emptyMessage);
            }
          }

          const updatedSubTotal = cartArr.reduce((total, item) => {
            return total + item.price * item.quantity;
          }, 0);

          subtotalElement.textContent = `₹${updatedSubTotal}`;
          cartTotalElement.textContent = `₹${updatedSubTotal}`;
        });

        let cartItemQuantity = document.createElement("span");
        cartItemQuantity.textContent = newCartItem.quantity;
        cartItemQuantity.classList.add("cart-item-quantity");

        quantityControlContainer.append(cartItemQuantity);

        let increaseQuantityBtn = document.createElement("button");
        increaseQuantityBtn.textContent = "+";
        quantityControlContainer.append(increaseQuantityBtn); //increase

        increaseQuantityBtn.addEventListener("click", () => {
          newCartItem.quantity++;
          cartItemQuantity.textContent = newCartItem.quantity;
          cartItemPrice.textContent = `₹${newCartItem.price * newCartItem.quantity}`;

          const updatedSubTotal = cartArr.reduce((total, item) => {
            return total + item.price * item.quantity;
          }, 0);
          subtotalElement.textContent = `₹${updatedSubTotal}`;
          cartTotalElement.textContent = `₹${updatedSubTotal}`;
        });

        let cartItemPrice = document.createElement("span");
        cartItemPrice.classList.add("cart-item-price");
        cartItemPrice.textContent = `₹${newCartItem.price * newCartItem.quantity}`;
        cartItem.append(cartItemPrice);
      }

      const subTotal = cartArr.reduce((total, item) => {
        return total + item.price * item.quantity;
      }, 0); // Calculate the updated cart subtotal after adding a new item.
      subtotalElement.textContent = `₹ ${subTotal}`;
      cartTotalElement.textContent = `₹ ${subTotal}`;

      //Update the cart badge with the total number of items.
      cartCountElement.textContent = cartArr.length;
    });
  });
};
renderFoodCards(foodArr);

//Filters food items by search term and selected category, then renders the result
const filterAndRenderFoods = function (food){

  let filteredFoods= food.filter((item)=>{
    return ((selectedCategory==="all") || (item.category === selectedCategory)) && ((item.name.toLowerCase().includes(searchTerm)));

  })

  renderFoodCards(filteredFoods);


}

//Listen for changes in serach input, task 2.2
searchInput.addEventListener("input", ()=>{

  //Get the user's search text and normalize it
    searchTerm=searchInput.value;
    searchTerm=searchTerm.trim().toLowerCase();
    
    //Apply both search and category filters
    filterAndRenderFoods(foodArr);
    
})

//Add a click event listner to every category button
categoryButtons.forEach((btn)=>{
    btn.addEventListener("click", ()=>{

      /*Remove the active class from all catagory
      so that only one button appears selected at a time*/
      categoryButtons.forEach((button)=>{
        button.classList.remove("active");
      })

      //Store the category of the clicked button
      selectedCategory= btn.dataset.category;

      // Refresh food cards using the selected category and search term
      filterAndRenderFoods(foodArr);
      // Add the active class to the clicked button
        btn.classList.add("active");  
    });

})
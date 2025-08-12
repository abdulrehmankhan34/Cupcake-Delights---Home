// Comprehensive Cupcake Data
export const products = [
  // Chocolate Category
  { 
    id: 1, 
    name: "Double Chocolate Cupcake", 
    price: 3.50, 
    category: "chocolate",
    image: "/assets/double-chocolate.jpg",
    description: "Rich chocolate cake with chocolate chips and dark chocolate frosting",
    ingredients: ["chocolate", "cocoa", "chocolate chips", "dark chocolate"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 5,
    inStock: true
  },
  { 
    id: 2, 
    name: "Chocolate Mint Cupcake", 
    price: 3.75, 
    category: "chocolate",
    image: "/assets/chocolate-mint.jpg",
    description: "Chocolate cake with refreshing mint frosting and chocolate drizzle",
    ingredients: ["chocolate", "mint extract", "chocolate drizzle"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 4,
    inStock: true
  },
  { 
    id: 3, 
    name: "Chocolate Raspberry Cupcake", 
    price: 4.00, 
    category: "chocolate",
    image: "/assets/chocolate-raspberry.jpg",
    description: "Chocolate cake with fresh raspberry filling and chocolate ganache",
    ingredients: ["chocolate", "raspberries", "ganache"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 5,
    inStock: true
  },

  // Vanilla Category
  { 
    id: 4, 
    name: "Classic Vanilla Cupcake", 
    price: 2.50, 
    category: "vanilla",
    image: "/assets/vanilla-classic.jpg",
    description: "Light and fluffy vanilla cake with vanilla buttercream",
    ingredients: ["vanilla", "butter", "sugar", "flour"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 4,
    inStock: true
  },
  { 
    id: 5, 
    name: "Vanilla Bean Cupcake", 
    price: 3.25,
    category: "vanilla",
    image: "/assets/vanilla-bean.jpg",
    description: "Premium vanilla bean cake with Madagascar vanilla frosting",
    ingredients: ["vanilla bean", "madagascar vanilla", "butter"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 4,
    inStock: true
  },
  { 
    id: 6, 
    name: "Vanilla Coconut Cupcake", 
    price: 3.50, 
    category: "vanilla",
    image: "/assets/vanilla-coconut.jpg",
    description: "Vanilla cake with coconut frosting and toasted coconut flakes",
    ingredients: ["vanilla", "coconut", "coconut flakes"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 3,
    inStock: true
  },

  // Fruit Category
  { 
    id: 7, 
    name: "Strawberry Cupcake", 
    price: 3.25, 
    category: "fruit",
    image: "/assets/strawberry.jpg",
    description: "Fresh strawberry cake with strawberry cream cheese frosting",
    ingredients: ["strawberries", "cream cheese", "strawberry puree"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 5,
    inStock: true
  },
  { 
    id: 8, 
    name: "Lemon Blueberry Cupcake", 
    price: 3.75, 
    category: "fruit",
    image: "/assets/lemon-blueberry.jpg",
    description: "Zesty lemon cake with fresh blueberries and lemon cream",
    ingredients: ["lemon", "blueberries", "lemon zest", "cream"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 4,
    inStock: true
  },
  { 
    id: 9, 
    name: "Orange Dreamsicle Cupcake", 
    price: 3.50, 
    category: "fruit",
    image: "/assets/orange-dreamsicle.jpg",
    description: "Orange cake with vanilla frosting, reminiscent of childhood treats",
    ingredients: ["orange", "vanilla", "orange zest"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 3,
    inStock: true
  },

  // Specialty Category
  { 
    id: 10, 
    name: "Red Velvet Cupcake", 
    price: 4.25, 
    category: "specialty",
    image: "/assets/red-velvet.jpg",
    description: "Classic red velvet with cream cheese frosting and red sprinkles",
    ingredients: ["red food coloring", "cocoa", "cream cheese", "buttermilk"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 5,
    inStock: true
  },
  { 
    id: 11, 
    name: "Carrot Cake Cupcake", 
    price: 3.75, 
    category: "specialty",
    image: "/assets/carrot-cake.jpg",
    description: "Spiced carrot cake with cream cheese frosting and walnuts",
    ingredients: ["carrots", "walnuts", "spices", "cream cheese"],
    allergens: ["gluten", "dairy", "eggs", "nuts"],
    popularity: 4,
    inStock: true
  },
  { 
    id: 12, 
    name: "Salted Caramel Cupcake", 
    price: 4.00, 
    category: "specialty",
    image: "/assets/salted-caramel.jpg",
    description: "Vanilla cake with salted caramel filling and caramel frosting",
    ingredients: ["caramel", "sea salt", "vanilla", "butter"],
    allergens: ["gluten", "dairy", "eggs"],
    popularity: 5,
    inStock: true
  }
];

// Cupcake base options for Mix & Match
export const baseOptions = [
  { id: 'vanilla', name: 'Vanilla', price: 2.00, emoji: '🧁', description: 'Classic vanilla base' },
  { id: 'chocolate', name: 'Chocolate', price: 2.25, emoji: '🍫', description: 'Rich chocolate base' },
  { id: 'red-velvet', name: 'Red Velvet', price: 2.50, emoji: '❤️', description: 'Southern red velvet base' },
  { id: 'carrot', name: 'Carrot Cake', price: 2.75, emoji: '🥕', description: 'Spiced carrot cake base' },
  { id: 'lemon', name: 'Lemon', price: 2.25, emoji: '🍋', description: 'Zesty lemon base' },
  { id: 'strawberry', name: 'Strawberry', price: 2.50, emoji: '🍓', description: 'Fresh strawberry base' }
];

// Frosting options for Mix & Match
export const frostingOptions = [
  { id: 'vanilla', name: 'Vanilla Buttercream', price: 0.75, emoji: '🥛', description: 'Classic vanilla frosting' },
  { id: 'chocolate', name: 'Chocolate Ganache', price: 1.00, emoji: '🍫', description: 'Rich chocolate ganache' },
  { id: 'cream-cheese', name: 'Cream Cheese', price: 0.85, emoji: '🧀', description: 'Tangy cream cheese frosting' },
  { id: 'strawberry', name: 'Strawberry', price: 0.90, emoji: '🍓', description: 'Fresh strawberry frosting' },
  { id: 'lemon', name: 'Lemon', price: 0.80, emoji: '🍋', description: 'Zesty lemon frosting' },
  { id: 'caramel', name: 'Salted Caramel', price: 1.25, emoji: '🍯', description: 'Salted caramel frosting' }
];

// Topping options for Mix & Match
export const toppingOptions = [
  { id: 'sprinkles', name: 'Rainbow Sprinkles', price: 0.25, emoji: '✨', description: 'Colorful rainbow sprinkles' },
  { id: 'chocolate-chips', name: 'Chocolate Chips', price: 0.35, emoji: '🍫', description: 'Mini chocolate chips' },
  { id: 'nuts', name: 'Chopped Nuts', price: 0.50, emoji: '🌰', description: 'Assorted chopped nuts' },
  { id: 'fruit', name: 'Fresh Fruit', price: 0.75, emoji: '🍓', description: 'Seasonal fresh fruit' },
  { id: 'coconut', name: 'Toasted Coconut', price: 0.40, emoji: '🥥', description: 'Toasted coconut flakes' },
  { id: 'caramel-drizzle', name: 'Caramel Drizzle', price: 0.60, emoji: '🍯', description: 'Caramel sauce drizzle' }
];

// Categories for filtering
export const categories = [
  { id: 'all', name: 'All Cupcakes', icon: '🧁' },
  { id: 'chocolate', name: 'Chocolate', icon: '🍫' },
  { id: 'vanilla', name: 'Vanilla', icon: '🥛' },
  { id: 'fruit', name: 'Fruit', icon: '🍓' },
  { id: 'specialty', name: 'Specialty', icon: '🎂' }
];

// Price ranges for filtering
export const priceRanges = [
  { id: 'all', name: 'All Prices', min: 0, max: 100 },
  { id: 'budget', name: 'Budget ($2.00 - $3.00)', min: 2.00, max: 3.00 },
  { id: 'mid', name: 'Mid-Range ($3.00 - $4.00)', min: 3.00, max: 4.00 },
  { id: 'premium', name: 'Premium ($4.00+)', min: 4.00, max: 100 }
];

// Cart and checkout data
export const cartData = {
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0
};

// Shipping options
export const shippingOptions = [
  { id: 'standard', name: 'Standard Delivery', price: 5.99, days: '3-5 business days' },
  { id: 'express', name: 'Express Delivery', price: 12.99, days: '1-2 business days' },
  { id: 'overnight', name: 'Overnight Delivery', price: 24.99, days: 'Next business day' }
];

// Payment methods
export const paymentMethods = [
  { id: 'credit-card', name: 'Credit Card', icon: '💳' },
  { id: 'paypal', name: 'PayPal', icon: '📱' },
  { id: 'apple-pay', name: 'Apple Pay', icon: '🍎' },
  { id: 'google-pay', name: 'Google Pay', icon: '🤖' }
];

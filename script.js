
// Sample product data with Indian e-commerce platforms
const products = [
    // Electronics (10 items)
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: 6639, icon: "🎧", competitors: { 
        "Amazon": { price: 7479, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 6299, delivery: 0, icon: "🟡" },
        "Myntra": { price: 6899, delivery: 99, icon: "🔴" },
        "Snapdeal": { price: 7199, delivery: 59, icon: "🔵" },
        "Nykaa": { price: 6999, delivery: 149, icon: "💗" }
    }},
    { id: 2, name: "Smart Watch", category: "Electronics", price: 16599, icon: "⌚", competitors: { 
        "Amazon": { price: 18299, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 15799, delivery: 0, icon: "🟡" },
        "Croma": { price: 17399, delivery: 199, icon: "⚫" },
        "Tata CLiQ": { price: 16999, delivery: 99, icon: "🟢" },
        "Reliance Digital": { price: 17699, delivery: 149, icon: "🔷" }
    }},
    { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 4149, icon: "🔊", competitors: { 
        "Amazon": { price: 4999, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 3799, delivery: 0, icon: "🟡" },
        "Snapdeal": { price: 4399, delivery: 59, icon: "🔵" },
        "Paytm Mall": { price: 4599, delivery: 79, icon: "💙" },
        "ShopClues": { price: 4299, delivery: 99, icon: "🟣" }
    }},
    { id: 4, name: "Gaming Keyboard", category: "Electronics", price: 7479, icon: "⌨️", competitors: { 
        "Amazon": { price: 8309, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 6639, delivery: 0, icon: "🟡" },
        "Croma": { price: 7894, delivery: 199, icon: "⚫" },
        "Reliance Digital": { price: 7649, delivery: 149, icon: "🔷" },
        "Vijay Sales": { price: 7999, delivery: 149, icon: "🛒" }
    }},
    { id: 5, name: "Wireless Mouse", category: "Electronics", price: 2074, icon: "🖱️", competitors: { 
        "Amazon": { price: 2489, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1909, delivery: 0, icon: "🟡" },
        "Snapdeal": { price: 2239, delivery: 59, icon: "🔵" },
        "Croma": { price: 2399, delivery: 199, icon: "⚫" },
        "Vijay Sales": { price: 2299, delivery: 149, icon: "🛒" }
    }},
    { id: 13, name: "Portable SSD 1TB", category: "Electronics", price: 8999, icon: "💾", competitors: {
        "Amazon": { price: 9500, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 8700, delivery: 0, icon: "🟡" },
        "Croma": { price: 9200, delivery: 99, icon: "⚫" }
    }},
    { id: 14, name: "Noise Cancelling Earbuds", category: "Electronics", price: 9999, icon: "🎧", competitors: {
        "Amazon": { price: 10500, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 9700, delivery: 0, icon: "🟡" },
        "Reliance Digital": { price: 10200, delivery: 120, icon: "🔷" }
    }},
    { id: 15, name: "Smart TV 4K 55-inch", category: "Electronics", price: 45000, icon: "📺", competitors: {
        "Amazon": { price: 48000, delivery: 200, icon: "🟠" },
        "Flipkart": { price: 44000, delivery: 0, icon: "🟡" },
        "Croma": { price: 46000, delivery: 150, icon: "⚫" }
    }},
    { id: 16, name: "Action Camera 4K", category: "Electronics", price: 22000, icon: "📸", competitors: {
        "Amazon": { price: 23500, delivery: 70, icon: "🟠" },
        "Flipkart": { price: 21500, delivery: 0, icon: "🟡" },
        "Tata CLiQ": { price: 22800, delivery: 100, icon: "🟢" }
    }},
    { id: 17, name: "Drone with HD Camera", category: "Electronics", price: 35000, icon: "🚁", competitors: {
        "Amazon": { price: 37000, delivery: 100, icon: "🟠" },
        "Flipkart": { price: 34500, delivery: 0, icon: "🟡" },
        "Snapdeal": { price: 36000, delivery: 80, icon: "🔵" }
    }},

    // Fashion (10 items)
    { id: 6, name: "Phone Case", category: "Fashion", price: 1245, icon: "📱", competitors: { 
        "Amazon": { price: 1659, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1079, delivery: 0, icon: "🟡" },
        "Myntra": { price: 1409, delivery: 99, icon: "🔴" },
        "Nykaa": { price: 1529, delivery: 149, icon: "💗" },
        "Ajio": { price: 1399, delivery: 199, icon: "🎨" }
    }},
    { id: 18, name: "Men's Casual Shirt", category: "Fashion", price: 899, icon: "👕", competitors: {
        "Myntra": { price: 950, delivery: 0, icon: "🔴" },
        "Ajio": { price: 870, delivery: 50, icon: "🎨" },
        "Flipkart": { price: 920, delivery: 70, icon: "🟡" }
    }},
    { id: 19, name: "Women's Denim Jeans", category: "Fashion", price: 1800, icon: "👖", competitors: {
        "Myntra": { price: 1950, delivery: 0, icon: "🔴" },
        "Amazon": { price: 1850, delivery: 49, icon: "🟠" },
        "Lifestyle": { price: 1700, delivery: 80, icon: "🛍️" }
    }},
    { id: 20, name: "Leather Wallet", category: "Fashion", price: 750, icon: "💼", competitors: {
        "Flipkart": { price: 780, delivery: 0, icon: "🟡" },
        "Amazon": { price: 800, delivery: 49, icon: "🟠" },
        "Snapdeal": { price: 720, delivery: 60, icon: "🔵" }
    }},
    { id: 21, name: "Sunglasses (UV Protect)", category: "Fashion", price: 1100, icon: "🕶️", competitors: {
        "Lenskart": { price: 1200, delivery: 0, icon: "👓" },
        "Myntra": { price: 1150, delivery: 70, icon: "🔴" },
        "Amazon": { price: 1050, delivery: 49, icon: "🟠" }
    }},
    { id: 22, name: "Sarees - Ethnic Wear", category: "Fashion", price: 3500, icon: "👚", competitors: {
        "Myntra": { price: 3700, delivery: 0, icon: "🔴" },
        "Ajio": { price: 3400, delivery: 100, icon: "🎨" },
        "Craftsvilla": { price: 3600, delivery: 120, icon: "🧵" }
    }},
    { id: 23, name: "Kids T-Shirt (Pack of 3)", category: "Fashion", price: 600, icon: "👶", competitors: {
        "FirstCry": { price: 650, delivery: 50, icon: "🍼" },
        "Flipkart": { price: 580, delivery: 0, icon: "🟡" },
        "Amazon": { price: 620, delivery: 49, icon: "🟠" }
    }},
    { id: 24, name: "Formal Shoes", category: "Fashion", price: 2500, icon: "👞", competitors: {
        "Myntra": { price: 2650, delivery: 0, icon: "🔴" },
        "Bata": { price: 2400, delivery: 80, icon: "👠" },
        "Amazon": { price: 2550, delivery: 49, icon: "🟠" }
    }},
    { id: 25, name: "Wrist Watch", category: "Fashion", price: 2000, icon: "⌚", competitors: {
        "Flipkart": { price: 2100, delivery: 0, icon: "🟡" },
        "Titan": { price: 1950, delivery: 70, icon: "🕰️" },
        "Myntra": { price: 2050, delivery: 99, icon: "🔴" }
    }},
    { id: 26, name: "Backpack (Travel)", category: "Fashion", price: 1500, icon: "🎒", competitors: {
        "Amazon": { price: 1600, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1450, delivery: 0, icon: "🟡" },
        "Wildcraft": { price: 1550, delivery: 100, icon: "🏕️" }
    }},

    // Home & Garden (10 items)
    { id: 4, name: "Laptop Stand", category: "Home & Garden", price: 2489, icon: "💻", competitors: { 
        "Amazon": { price: 2899, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 2319, delivery: 0, icon: "🟡" },
        "OfficeDepot": { price: 2659, delivery: 129, icon: "📋" },
        "Staples": { price: 2799, delivery: 149, icon: "📎" },
        "Pepperfry": { price: 2999, delivery: 199, icon: "🏠" }
    }},
    { id: 27, name: "Smart LED Bulb", category: "Home & Garden", price: 599, icon: "💡", competitors: {
        "Amazon": { price: 650, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 570, delivery: 0, icon: "🟡" },
        "Philips": { price: 620, delivery: 30, icon: "⚪" }
    }},
    { id: 28, name: "Coffee Maker", category: "Home & Garden", price: 2500, icon: "☕", competitors: {
        "Amazon": { price: 2700, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 2400, delivery: 0, icon: "🟡" },
        "Croma": { price: 2600, delivery: 99, icon: "⚫" }
    }},
    { id: 29, name: "Non-stick Frying Pan", category: "Home & Garden", price: 800, icon: "🍳", competitors: {
        "Amazon": { price: 850, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 780, delivery: 0, icon: "🟡" },
        "Meyer": { price: 820, delivery: 60, icon: "🔪" }
    }},
    { id: 30, name: "Queen Size Bed Sheet Set", category: "Home & Garden", price: 1200, icon: "🛏️", competitors: {
        "Amazon": { price: 1300, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1150, delivery: 0, icon: "🟡" },
        "Pepperfry": { price: 1250, delivery: 150, icon: "🏠" }
    }},
    { id: 31, name: "Indoor Plant (Money Plant)", category: "Home & Garden", price: 300, icon: "🪴", competitors: {
        "NurseryLive": { price: 350, delivery: 50, icon: "🌿" },
        "Amazon": { price: 320, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 280, delivery: 0, icon: "🟡" }
    }},
    { id: 32, name: "Vacuum Cleaner (Handheld)", category: "Home & Garden", price: 4000, icon: "🧹", competitors: {
        "Amazon": { price: 4200, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 3900, delivery: 0, icon: "🟡" },
        "Eureka Forbes": { price: 4100, delivery: 100, icon: "💦" }
    }},
    { id: 33, name: "Digital Kitchen Scale", category: "Home & Garden", price: 600, icon: "⚖️", competitors: {
        "Amazon": { price: 650, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 580, delivery: 0, icon: "🟡" }
    }},
    { id: 34, name: "Aroma Diffuser", category: "Home & Garden", price: 900, icon: "🌸", competitors: {
        "Amazon": { price: 950, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 880, delivery: 0, icon: "🟡" },
        "Nykaa": { price: 920, delivery: 80, icon: "💗" }
    }},
    { id: 35, name: "Wall Art Decor", category: "Home & Garden", price: 1500, icon: "🖼️", competitors: {
        "Amazon": { price: 1600, delivery: 49, icon: "🟠" },
        "Pepperfry": { price: 1450, delivery: 199, icon: "🏠" },
        "Myntra": { price: 1550, delivery: 99, icon: "🔴" }
    }},

    // Sports (10 items)
    { id: 9, name: "Running Shoes", category: "Sports", price: 3499, icon: "👟", competitors: {
        "Myntra": { price: 3899, delivery: 0, icon: "🔴" },
        "Decathlon": { price: 3299, delivery: 99, icon: "🟩" },
        "Adidas": { price: 4000, delivery: 49, icon: "⬛" }
    }},
    { id: 10, name: "Yoga Mat", category: "Sports", price: 999, icon: "🧘", competitors: {
        "Amazon": { price: 1100, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 950, delivery: 0, icon: "🟡" }
    }},
    { id: 36, name: "Cricket Bat (Junior)", category: "Sports", price: 1200, icon: "🏏", competitors: {
        "Amazon": { price: 1300, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1150, delivery: 0, icon: "🟡" }
    }},
    { id: 37, name: "Football (Size 5)", category: "Sports", price: 700, icon: "⚽", competitors: {
        "Decathlon": { price: 750, delivery: 50, icon: "🟩" },
        "Amazon": { price: 680, delivery: 49, icon: "🟠" }
    }},
    { id: 38, name: "Dumbbell Set (5kg x 2)", category: "Sports", price: 1800, icon: "�", competitors: {
        "Amazon": { price: 1950, delivery: 100, icon: "🟠" },
        "Flipkart": { price: 1750, delivery: 0, icon: "🟡" },
        "Decathlon": { price: 1850, delivery: 80, icon: "🟩" }
    }},
    { id: 39, name: "Skipping Rope", category: "Sports", price: 250, icon: "➰", competitors: {
        "Amazon": { price: 280, delivery: 40, icon: "🟠" },
        "Flipkart": { price: 230, delivery: 0, icon: "🟡" }
    }},
    { id: 40, name: "Tennis Racket", category: "Sports", price: 2200, icon: "🎾", competitors: {
        "Flipkart": { price: 2300, delivery: 0, icon: "🟡" },
        "Decathlon": { price: 2100, delivery: 99, icon: "🟩" },
        "Amazon": { price: 2250, delivery: 49, icon: "🟠" }
    }},
    { id: 41, name: "Swimming Goggles", category: "Sports", price: 400, icon: "🏊", competitors: {
        "Amazon": { price: 450, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 380, delivery: 0, icon: "🟡" }
    }},
    { id: 42, name: "Protein Powder (1kg)", category: "Sports", price: 2500, icon: "🥤", competitors: {
        "MyProtein": { price: 2700, delivery: 0, icon: "💙" },
        "Amazon": { price: 2600, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 2450, delivery: 0, icon: "🟡" }
    }},
    { id: 43, name: "Badminton Shuttlecock (Pack of 6)", category: "Sports", price: 350, icon: "🏸", competitors: {
        "Amazon": { price: 380, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 330, delivery: 0, icon: "🟡" }
    }},

    // Books (10 items)
    { id: 11, name: "Cookbook", category: "Books", price: 750, icon: "📖", competitors: {
        "Amazon": { price: 800, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 720, delivery: 0, icon: "🟡" },
        "Crossword": { price: 780, delivery: 60, icon: "🟫" }
    }},
    { id: 44, name: "Fiction Novel (Bestseller)", category: "Books", price: 400, icon: "📚", competitors: {
        "Amazon": { price: 450, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 380, delivery: 0, icon: "🟡" },
        "Sapna Book House": { price: 420, delivery: 50, icon: "📚" }
    }},
    { id: 45, name: "Self-Help Book", category: "Books", price: 300, icon: "💡", competitors: {
        "Amazon": { price: 330, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 280, delivery: 0, icon: "🟡" }
    }},
    { id: 46, name: "Children's Story Book", category: "Books", price: 200, icon: "👧", competitors: {
        "Amazon": { price: 220, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 190, delivery: 0, icon: "🟡" }
    }},
    { id: 47, name: "Academic Textbook", category: "Books", price: 1500, icon: "🎓", competitors: {
        "Amazon": { price: 1600, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1450, delivery: 0, icon: "🟡" },
        "Higher Ed Books": { price: 1550, delivery: 100, icon: "🏫" }
    }},
    { id: 48, name: "Biography", category: "Books", price: 600, icon: "📜", competitors: {
        "Amazon": { price: 650, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 580, delivery: 0, icon: "🟡" }
    }},
    { id: 49, name: "Graphic Novel", category: "Books", price: 800, icon: "🦸", competitors: {
        "Amazon": { price: 850, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 780, delivery: 0, icon: "🟡" }
    }},
    { id: 50, name: "Travel Guidebook", category: "Books", price: 450, icon: "✈️", competitors: {
        "Amazon": { price: 480, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 420, delivery: 0, icon: "🟡" }
    }},
    { id: 51, name: "Poetry Collection", category: "Books", price: 250, icon: "✍️", competitors: {
        "Amazon": { price: 270, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 230, delivery: 0, icon: "🟡" }
    }},
    { id: 52, name: "Art History Book", category: "Books", price: 1200, icon: "🎨", competitors: {
        "Amazon": { price: 1300, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1150, delivery: 0, icon: "🟡" }
    }},

    // Beauty (10 items)
    { id: 12, name: "Face Serum", category: "Beauty", price: 1500, icon: "✨", competitors: {
        "Nykaa": { price: 1450, delivery: 0, icon: "💗" },
        "Myntra": { price: 1550, delivery: 99, icon: "🔴" }
    }},
    { id: 53, name: "Sunscreen (SPF 50)", category: "Beauty", price: 700, icon: "☀️", competitors: {
        "Nykaa": { price: 680, delivery: 0, icon: "💗" },
        "Amazon": { price: 720, delivery: 49, icon: "🟠" }
    }},
    { id: 54, name: "Moisturizer (Hydrating)", category: "Beauty", price: 900, icon: "💧", competitors: {
        "Nykaa": { price: 880, delivery: 0, icon: "💗" },
        "Myntra": { price: 920, delivery: 70, icon: "🔴" }
    }},
    { id: 55, name: "Shampoo & Conditioner Set", category: "Beauty", price: 600, icon: "🧴", competitors: {
        "Nykaa": { price: 580, delivery: 0, icon: "💗" },
        "Amazon": { price: 620, delivery: 49, icon: "🟠" }
    }},
    { id: 56, name: "Lipstick (Matte Finish)", category: "Beauty", price: 450, icon: "💄", competitors: {
        "Nykaa": { price: 430, delivery: 0, icon: "💗" },
        "Myntra": { price: 470, delivery: 60, icon: "🔴" }
    }},
    { id: 57, name: "Perfume (Eau de Parfum)", category: "Beauty", price: 2500, icon: "💨", competitors: {
        "Nykaa": { price: 2400, delivery: 0, icon: "💗" },
        "Sephora": { price: 2600, delivery: 100, icon: "🖤" },
        "Myntra": { price: 2550, delivery: 99, icon: "🔴" }
    }},
    { id: 58, name: "Hair Dryer", category: "Beauty", price: 1800, icon: "🌬️", competitors: {
        "Amazon": { price: 1900, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1750, delivery: 0, icon: "🟡" },
        "Croma": { price: 1850, delivery: 80, icon: "⚫" }
    }},
    { id: 59, name: "Nail Polish Set", category: "Beauty", price: 300, icon: "💅", competitors: {
        "Nykaa": { price: 290, delivery: 0, icon: "💗" },
        "Amazon": { price: 310, delivery: 49, icon: "🟠" }
    }},
    { id: 60, name: "Facial Cleanser", category: "Beauty", price: 800, icon: "🧼", competitors: {
        "Nykaa": { price: 780, delivery: 0, icon: "💗" },
        "Amazon": { price: 820, delivery: 49, icon: "🟠" }
    }},
    { id: 61, name: "Body Lotion", category: "Beauty", price: 500, icon: "🧴", competitors: {
        "Nykaa": { price: 480, delivery: 0, icon: "💗" },
        "Myntra": { price: 520, delivery: 70, icon: "🔴" }
    }},

    // Food (10 items)
    { id: 62, name: "Organic Basmati Rice (5kg)", category: "Food", price: 600, icon: "🍚", competitors: {
        "BigBasket": { price: 620, delivery: 30, icon: "🟩" },
        "Amazon": { price: 650, delivery: 49, icon: "🟠" },
        "Grofers": { price: 580, delivery: 20, icon: "🍊" }
    }},
    { id: 63, name: "Extra Virgin Olive Oil (1L)", category: "Food", price: 850, icon: "🍾", competitors: {
        "BigBasket": { price: 880, delivery: 30, icon: "🟩" },
        "Amazon": { price: 900, delivery: 49, icon: "🟠" },
        "Nature's Basket": { price: 820, delivery: 50, icon: "🧺" }
    }},
    { id: 64, name: "Assorted Tea Bags (100 pcs)", category: "Food", price: 300, icon: "☕", competitors: {
        "BigBasket": { price: 320, delivery: 20, icon: "🟩" },
        "Amazon": { price: 330, delivery: 49, icon: "🟠" }
    }},
    { id: 65, name: "Dry Fruits Mix (500g)", category: "Food", price: 700, icon: "🌰", competitors: {
        "BigBasket": { price: 720, delivery: 30, icon: "🟩" },
        "Amazon": { price: 750, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 680, delivery: 0, icon: "🟡" }
    }},
    { id: 66, name: "Instant Coffee (200g)", category: "Food", price: 350, icon: "☕", competitors: {
        "BigBasket": { price: 360, delivery: 20, icon: "🟩" },
        "Amazon": { price: 380, delivery: 49, icon: "🟠" }
    }},
    { id: 67, name: "Organic Honey (500g)", category: "Food", price: 450, icon: "🍯", competitors: {
        "BigBasket": { price: 470, delivery: 30, icon: "🟩" },
        "Amazon": { price: 480, delivery: 49, icon: "🟠" }
    }},
    { id: 68, name: "Whole Wheat Bread", category: "Food", price: 60, icon: "🍞", competitors: {
        "Grofers": { price: 65, delivery: 10, icon: "🍊" },
        "Local Store": { price: 55, delivery: 0, icon: "🏬" }
    }},
    { id: 69, name: "Fresh Apples (1kg)", category: "Food", price: 200, icon: "🍎", competitors: {
        "BigBasket": { price: 210, delivery: 30, icon: "🟩" },
        "Grofers": { price: 190, delivery: 20, icon: "🍊" }
    }},
    { id: 70, name: "Dairy Milk Chocolate (100g)", category: "Food", price: 100, icon: "🍫", competitors: {
        "Amazon": { price: 110, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 95, delivery: 0, icon: "🟡" }
    }},
    { id: 71, name: "Pasta (Durum Wheat - 500g)", category: "Food", price: 150, icon: "🍝", competitors: {
        "BigBasket": { price: 160, delivery: 25, icon: "🟩" },
        "Amazon": { price: 170, delivery: 49, icon: "🟠" }
    }},
    
    // Toys (10 items)
    { id: 72, name: "Building Blocks Set (100 pcs)", category: "Toys", price: 900, icon: "🧱", competitors: {
        "Amazon": { price: 950, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 880, delivery: 0, icon: "🟡" },
        "Hamleys": { price: 980, delivery: 70, icon: "🧸" }
    }},
    { id: 73, name: "Remote Control Car", category: "Toys", price: 1500, icon: "🏎️", competitors: {
        "Amazon": { price: 1600, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1450, delivery: 0, icon: "🟡" }
    }},
    { id: 74, name: "Plush Teddy Bear (Large)", category: "Toys", price: 700, icon: "🐻", competitors: {
        "Amazon": { price: 750, delivery: 49, icon: "🟠" },
        "FirstCry": { price: 680, delivery: 50, icon: "🍼" }
    }},
    { id: 75, name: "Board Game (Strategy)", category: "Toys", price: 1200, icon: "🎲", competitors: {
        "Amazon": { price: 1300, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1150, delivery: 0, icon: "🟡" }
    }},
    { id: 76, name: "Art & Craft Kit", category: "Toys", price: 500, icon: "🎨", competitors: {
        "Amazon": { price: 550, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 480, delivery: 0, icon: "🟡" }
    }},
    { id: 77, name: "Doll Set (Fashion Dolls)", category: "Toys", price: 800, icon: "👧", competitors: {
        "Amazon": { price: 850, delivery: 49, icon: "🟠" },
        "FirstCry": { price: 780, delivery: 60, icon: "🍼" }
    }},
    { id: 78, name: "Educational Tablet (Kids)", category: "Toys", price: 2500, icon: "📱", competitors: {
        "Amazon": { price: 2650, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 2400, delivery: 0, icon: "🟡" }
    }},
    { id: 79, name: "Water Gun (Large)", category: "Toys", price: 300, icon: "🔫", competitors: {
        "Amazon": { price: 320, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 280, delivery: 0, icon: "🟡" }
    }},
    { id: 80, name: "Toy Train Set", category: "Toys", price: 1100, icon: "🚂", competitors: {
        "Amazon": { price: 1200, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1050, delivery: 0, icon: "🟡" }
    }},
    { id: 81, name: "Puzzle (1000 pieces)", category: "Toys", price: 600, icon: "🧩", competitors: {
        "Amazon": { price: 650, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 580, delivery: 0, icon: "🟡" }
    }},

    // Automotive (10 items)
    { id: 82, name: "Car Cleaning Kit", category: "Automotive", price: 999, icon: "🚗", competitors: {
        "Amazon": { price: 1050, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 950, delivery: 0, icon: "🟡" },
        "GoMechanic": { price: 1020, delivery: 80, icon: "🔧" }
    }},
    { id: 83, name: "Car Air Purifier", category: "Automotive", price: 1800, icon: "🌬️", competitors: {
        "Amazon": { price: 1900, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1750, delivery: 0, icon: "🟡" }
    }},
    { id: 84, name: "Puncture Repair Kit", category: "Automotive", price: 400, icon: "⚙️", competitors: {
        "Amazon": { price: 430, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 380, delivery: 0, icon: "🟡" }
    }},
    { id: 85, name: "Dashboard Polish (500ml)", category: "Automotive", price: 250, icon: "✨", competitors: {
        "Amazon": { price: 270, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 230, delivery: 0, icon: "🟡" }
    }},
    { id: 86, name: "Car Seat Cover Set", category: "Automotive", price: 2500, icon: "🛋️", competitors: {
        "Amazon": { price: 2650, delivery: 100, icon: "🟠" },
        "Flipkart": { price: 2400, delivery: 0, icon: "🟡" },
        "AutoFurnish": { price: 2550, delivery: 150, icon: "💺" }
    }},
    { id: 87, name: "Jump Starter Cable", category: "Automotive", price: 1200, icon: "⚡", competitors: {
        "Amazon": { price: 1300, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1150, delivery: 0, icon: "🟡" }
    }},
    { id: 88, name: "Mobile Holder for Car", category: "Automotive", price: 300, icon: "📱", competitors: {
        "Amazon": { price: 320, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 280, delivery: 0, icon: "🟡" }
    }},
    { id: 89, name: "Tyre Inflator (Portable)", category: "Automotive", price: 1700, icon: "💨", competitors: {
        "Amazon": { price: 1800, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1650, delivery: 0, icon: "🟡" }
    }},
    { id: 90, name: "Car Floor Mats (Set)", category: "Automotive", price: 800, icon: "👣", competitors: {
        "Amazon": { price: 850, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 780, delivery: 0, icon: "🟡" }
    }},
    { id: 91, name: "Car Dash Cam", category: "Automotive", price: 3000, icon: "📹", competitors: {
        "Amazon": { price: 3200, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 2900, delivery: 0, icon: "🟡" },
        "GoMechanic": { price: 3100, delivery: 100, icon: "🔧" }
    }},

    // Health (10 items)
    { id: 92, name: "Digital Thermometer", category: "Health", price: 250, icon: "🌡️", competitors: {
        "Apollo Pharmacy": { price: 270, delivery: 30, icon: "⚕️" },
        "Amazon": { price: 260, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 240, delivery: 0, icon: "🟡" }
    }},
    { id: 93, name: "Blood Pressure Monitor", category: "Health", price: 1800, icon: "🩺", competitors: {
        "Apollo Pharmacy": { price: 1900, delivery: 50, icon: "⚕️" },
        "Amazon": { price: 1850, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 1750, delivery: 0, icon: "🟡" }
    }},
    { id: 94, name: "First Aid Kit (Basic)", category: "Health", price: 500, icon: "🩹", competitors: {
        "Amazon": { price: 550, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 480, delivery: 0, icon: "🟡" }
    }},
    { id: 95, name: "Hand Sanitizer (500ml)", category: "Health", price: 150, icon: "🧴", competitors: {
        "Apollo Pharmacy": { price: 160, delivery: 20, icon: "⚕️" },
        "Amazon": { price: 170, delivery: 49, icon: "🟠" }
    }},
    { id: 96, name: "Pulse Oximeter", category: "Health", price: 1000, icon: " пульс", competitors: {
        "Amazon": { price: 1050, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 980, delivery: 0, icon: "🟡" }
    }},
    { id: 97, name: "Multivitamin Tablets (60 pcs)", category: "Health", price: 300, icon: "💊", competitors: {
        "Apollo Pharmacy": { price: 320, delivery: 30, icon: "⚕️" },
        "Amazon": { price: 330, delivery: 49, icon: "🟠" }
    }},
    { id: 98, name: "Hot Water Bag", category: "Health", price: 200, icon: "🌡️", competitors: {
        "Amazon": { price: 220, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 190, delivery: 0, icon: "🟡" }
    }},
    { id: 99, name: "Weight Scale (Digital)", category: "Health", price: 800, icon: "⚖️", competitors: {
        "Amazon": { price: 850, delivery: 49, icon: "🟠" },
        "Flipkart": { price: 780, delivery: 0, icon: "🟡" }
    }},
    { id: 100, name: "Protein Bars (Pack of 6)", category: "Health", price: 450, icon: "🍫", competitors: {
        "Amazon": { price: 480, delivery: 49, icon: "🟠" },
        "MyProtein": { price: 420, delivery: 0, icon: "💙" }
    }},
    { id: 101, name: "Yoga Pants (Women's)", category: "Health", price: 700, icon: "🧘‍♀️", competitors: {
        "Myntra": { price: 750, delivery: 0, icon: "🔴" },
        "Amazon": { price: 720, delivery: 49, icon: "🟠" }
    }}
];

let cart = [];
let currentPage = 'home';
let selectedSellers = {}; 
let orderHistory = []; // Stores past orders
let cumulativeSavings = 0; // Stores total savings across all orders
let isProUser = false; // New state for Pro user status

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    generateProducts(products); // Generate all products initially
    updateCartCount();
    updateCartDisplay();
    
    // Login form handler
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.querySelector('.login-btn');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }

    // Navigation handler
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', function() {
            document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    updateProStatusDisplay(); // Update pro status on load
});

// Handles login, hides login page and shows main application
function handleLogin(e) {
    e.preventDefault();
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    if (!emailInput.value.trim() || !passwordInput.value.trim()) {
        showCartMessage("Please enter both email and password.", true);
        return;
    }

    const loginPage = document.getElementById('loginPage');
    const mainApp = document.getElementById('mainApp');
    
    if (loginPage && mainApp) {
        loginPage.style.display = 'none';
        mainApp.style.display = 'block';
        mainApp.classList.add('show');
        showPage('home'); // Ensure home page is visible
    }
}

// Generates product cards on the specified grid
function generateProducts(productsToDisplay, targetGridId = 'productsGrid') {
    const grid = document.getElementById(targetGridId);
    grid.innerHTML = ''; // Clear existing products
    if (productsToDisplay.length === 0) {
        grid.innerHTML = '<div style="text-align: center; width: 100%; padding: 50px; color: #666; font-size: 18px;">No products found for your search.</div>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Add price alert button conditionally based on pro status
        const priceAlertButtonHtml = isProUser ?
            `<button class="price-alert-btn" onclick="setPriceAlert(${product.id})">Set Price Alert</button>` :
            `<button class="price-alert-btn disabled" onclick="showCartMessage('Price Alert is a Pro feature! Upgrade to Pro to use this.', true)">Pro Feature</button>`;

        // Add share button
        const shareButtonHtml = `<button class="share-btn" onclick="shareProduct(${product.id})">Share Product</button>`;


        productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₹${product.price}</div>
                ${priceAlertButtonHtml}
                ${shareButtonHtml}
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}, this)">Add to Cart</button>
            </div>
        `;
        grid.appendChild(productCard);
    });
        // Show personalized filters only if pro user and on home page
    document.getElementById('personalizedFilters').style.display = (isProUser && targetGridId === 'productsGrid') ? 'block' : 'none';
}

// Simulates setting a price alert (Pro Feature)
function setPriceAlert(productId) {
    if (isProUser) {
        const product = products.find(p => p.id === productId);
        showCartMessage(`Price alert set for ${product.name}! We'll notify you of drops.`);
    } else {
        showCartMessage('Price Alert is a Pro feature! Upgrade to Pro to use this.', true);
    }
}

// Shares product URL
function shareProduct(productId) {
    const product = products.find(p => p.id === productId);
    const productUrl = `https://pricewise.com/product/${product.id}/${encodeURIComponent(product.name.replace(/\s/g, '-'))}`; // Mock URL

    if (navigator.share) {
        navigator.share({
            title: `Check out ${product.name} on PriceWise!`,
            text: `I found a great deal on ${product.name}. Check it out on PriceWise!`,
            url: productUrl,
        }).then(() => {
            showCartMessage('Product shared successfully!');
        }).catch((error) => {
            // Fallback for when share dialog is cancelled or fails
            console.error('Share failed:', error);
            showCartMessage('Could not share. URL copied to clipboard!', false);
            copyToClipboard(productUrl);
        });
    } else {
        // Fallback for browsers that don't support navigator.share
        copyToClipboard(productUrl);
        showCartMessage('Product URL copied to clipboard!', false);
    }
}

function copyToClipboard(text) {
    if (window.clipboardData && window.clipboardData.setData) {
        // IE specific code path to prevent textarea being shown while dialog is visible.
        return window.clipboardData.setData("Text", text);

    } else if (document.queryCommandSupported && document.queryCommandSupported("copy")) {
        var textarea = document.createElement("textarea");
        textarea.textContent = text;
        textarea.style.position = "fixed";  // Prevent scrolling to bottom of page in MS Edge.
        document.body.appendChild(textarea);
        textarea.select();
        try {
            return document.execCommand("copy");  // Security exception may be thrown by some browsers.
        } catch (ex) {
            console.warn("Copy to clipboard failed.", ex);
            return false;
        } finally {
            document.body.removeChild(textarea);
        }
    }
}


// Adds an item to the cart with animation and message
function addToCart(productId, buttonElement) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        // If adding a new item, set its initially selected seller to the cheapest one
        const cheapestCompetitorName = Object.keys(product.competitors).reduce((a, b) => 
            product.competitors[a].price < product.competitors[b].price ? a : b
        );
        cart.push({ ...product, quantity: 1 });
        selectedSellers[productId] = cheapestCompetitorName;
    }
    
    updateCartCount();
    updateCartDisplay();
    showCartMessage(`${product.name} added to cart!`);

    // Add animation class
    const productCard = buttonElement.closest('.product-card');
    if (productCard) {
        productCard.classList.add('adding-to-cart');
        setTimeout(() => {
            productCard.classList.remove('adding-to-cart');
        }, 600); // Duration of the animation
    }
}

// Shows a temporary message box
let messageBoxTimeout;
function showCartMessage(message, isError = false) {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.style.backgroundColor = isError ? '#f44336' : '#4CAF50'; // Red for error, green for success
    messageBox.classList.add('show');

    if (messageBoxTimeout) {
        clearTimeout(messageBoxTimeout);
    }
    messageBoxTimeout = setTimeout(() => {
        messageBox.classList.remove('show');
    }, 3000); // Message disappears after 3 seconds
}


// Removes an item from the cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    delete selectedSellers[productId]; // Also remove from selected sellers
    updateCartCount();
    updateCartDisplay();
}

// Updates the quantity of an item in the cart
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        updateCartCount();
        updateCartDisplay();
        updateCheckoutTotal(); // Update total if quantity changes in cart page
    }
}

// Updates the cart count displayed in the header icon
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Updates the display of items in the cart page
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align: center; padding: 40px; color: #666; font-size: 18px;">Your cart is empty. Start shopping!</div>';
        updateCartSummary();
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        // Get the currently selected seller for this item
        const currentSellerName = selectedSellers[item.id] || Object.keys(item.competitors)[0]; // Default to first if not set
        const currentSellerData = item.competitors[currentSellerName];

        cartItem.innerHTML = `
            <div class="cart-item-image">${item.icon}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${currentSellerData.price}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" 
                            onchange="updateQuantity(${item.id}, parseInt(this.value))">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
                <div class="price-comparison">
                    <h4>💰 Price Comparison (<span style="color: #ff6b35;">Selected: ${currentSellerName}</span>)</h4>
                    <div class="competitor-prices">
                        ${Object.entries(item.competitors).map(([store, data]) => `
                            <div class="competitor-price ${selectedSellers[item.id] === store ? 'cheapest' : ''}" 
                                    onclick="selectSellerForItem(${item.id}, '${store}', event)">
                                ${data.icon} ${store}: ₹${data.price} ${data.delivery === 0 ? '(Free)' : `(+₹${data.delivery})`}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

// Updates the order summary in the cart page
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => {
        const selectedSellerPrice = item.competitors[selectedSellers[item.id]] ? item.competitors[selectedSellers[item.id]].price : item.price;
        return total + (selectedSellerPrice * item.quantity);
    }, 0);

    // Calculate total delivery based on selected sellers. Max delivery among all selected items.
    let totalDelivery = 0;
    if (cart.length > 0) {
            totalDelivery = Math.max(...cart.map(item => {
            const sellerName = selectedSellers[item.id];
            return item.competitors[sellerName] ? item.competitors[sellerName].delivery : 0;
        }));
    }
    
    const total = subtotal + totalDelivery; 

    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(0)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(0)}`;
    updateCheckoutTotal(); // Also update checkout page total
    calculateSavings(); // Calculate and display savings
}

// Selects a seller for a specific item in the cart
function selectSellerForItem(itemId, sellerName, event) {
    selectedSellers[itemId] = sellerName;
    updateCartDisplay(); // Re-render cart to show new selection and update totals
}

// Shows the specified page and updates navigation
function showPage(pageName) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageName) {
            item.classList.add('active');
        }
    });

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName + 'Page').classList.add('active');

    currentPage = pageName;

    if (pageName === 'cart') {
        updateCartDisplay();
    }
    if (pageName === 'checkout') {
        updateCheckoutTotal();
    }
    if (pageName === 'profile') {
        renderProfilePage();
    }
    if (pageName === 'home') {
        generateProducts(products); // Re-render products to apply Pro feature changes
    }
    if (pageName === 'categoryProducts') {
        // This page is rendered by openCategoryPage, not directly by showPage
        // No action needed here, just ensures the page is activated
    }
}

// Updates the final total on the checkout page
function updateCheckoutTotal() {
    const subtotal = cart.reduce((total, item) => {
        const selectedSellerPrice = item.competitors[selectedSellers[item.id]] ? item.competitors[selectedSellers[item.id]].price : item.price;
        return total + (selectedSellerPrice * item.quantity);
    }, 0);

    let totalDelivery = 0;
    if (cart.length > 0) {
            totalDelivery = Math.max(...cart.map(item => {
            const sellerName = selectedSellers[item.id];
            return item.competitors[sellerName] ? item.competitors[sellerName].delivery : 0;
        }));
    }
    
    const finalTotal = subtotal + totalDelivery; 
    document.getElementById('finalTotal').textContent = `₹${finalTotal.toFixed(0)}`;
    calculateSavings(); // Re-calculate savings when total updates
}

// Calculates and displays potential savings
function calculateSavings() {
    let totalActualPrice = 0; // Price if bought from the highest competitor for each item
    let totalOurPrice = 0; // Price if bought from our selected sellers

    cart.forEach(item => {
        const prices = Object.values(item.competitors).map(c => c.price);
        const highestPrice = Math.max(...prices);
        totalActualPrice += (highestPrice * item.quantity);

        const selectedSellerPrice = item.competitors[selectedSellers[item.id]] ? item.competitors[selectedSellers[item.id]].price : item.price;
        totalOurPrice += (selectedSellerPrice * item.quantity);
    });

    const savings = totalActualPrice - totalOurPrice;
    document.getElementById('actualSavings').textContent = savings.toFixed(0);
    return savings; // Return the calculated savings for order history
}

// Places the order and shows success modal
function placeOrder() {
    if (cart.length === 0) {
        showCartMessage('Your cart is empty. Add items before placing an order!', true);
        return;
    }
    
    // Check if all items have a selected seller (should be by default now)
    for (const item of cart) {
        if (!selectedSellers[item.id]) {
            showCartMessage('Please ensure a seller is selected for all items in your cart!', true);
            return;
        }
    }

    // Validate shipping and payment information
    const requiredFields = [
        document.getElementById('firstName'),
        document.getElementById('lastName'),
        document.getElementById('address'),
        document.getElementById('city'),
        document.getElementById('state'),
        document.getElementById('zipCode'),
        document.getElementById('cardNumber'),
        document.getElementById('expiryDate'),
        document.getElementById('cvv')
    ];

    for (const field of requiredFields) {
        if (!field.value.trim()) {
            showCartMessage(`Please fill in your ${field.previousElementSibling.textContent.toLowerCase()} before placing the order.`, true);
            field.focus();
            return;
        }
    }


    const uniqueSellers = [...new Set(Object.values(selectedSellers))];
    const finalTotalValue = document.getElementById('finalTotal').textContent;
    
    let currentOrderSavings = 0;
    cart.forEach(item => {
        const prices = Object.values(item.competitors).map(c => c.price);
        const highestPrice = Math.max(...prices);
        const selectedSellerPrice = item.competitors[selectedSellers[item.id]].price;
        currentOrderSavings += (highestPrice - selectedSellerPrice) * item.quantity;
    });

    cumulativeSavings += currentOrderSavings; // Add current order's savings to cumulative

    const orderId = '#PW-' + Math.floor(Math.random() * 1000000);
    const orderDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

    const orderDetails = {
        id: orderId,
        date: orderDate,
        total: finalTotalValue,
        orderedFrom: uniqueSellers.join(', '),
        savings: currentOrderSavings, // Store actual savings for this order
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            seller: selectedSellers[item.id],
            price: item.competitors[selectedSellers[item.id]].price,
            originalPrice: Math.max(...Object.values(item.competitors).map(c => c.price)) // Store max price for this item
        }))
    };
    orderHistory.push(orderDetails);

    // Populate modal details
    document.getElementById('modalOrderId').textContent = orderId;
    document.getElementById('modalTotalAmount').textContent = finalTotalValue;
    document.getElementById('modalOrderedFrom').textContent = uniqueSellers.join(', ');
    document.getElementById('modalOrderSavings').textContent = `₹${currentOrderSavings.toFixed(0)}`;


    document.getElementById('orderSuccessModal').classList.add('show');
    cart = []; // Clear cart after successful order
    selectedSellers = {};
    updateCartCount();
    updateCartDisplay();
    renderProfilePage(); // Update profile page immediately
}

// Closes the order success modal and redirects to home
function closeOrderSuccessModal() {
    document.getElementById('orderSuccessModal').classList.remove('show');
    showPage('home'); // Redirect to home after closing modal
}

// Search functionality for product names
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    generateProducts(filteredProducts); // Re-generate products based on search term
    showPage('home'); // Ensure we are on the home page to see results
}

// Opens a new page for a specific category
function openCategoryPage(categoryName) {
    const filteredProducts = products.filter(product => 
        product.category === categoryName
    );
    document.getElementById('categoryPageTitle').textContent = `${categoryName} Products`;
    generateProducts(filteredProducts, 'categoryProductsGrid'); // Generate products in the category grid
    showPage('categoryProducts'); // Show the category products page
}

// Renders the profile page with order history and total savings
function renderProfilePage() {
    document.getElementById('cumulativeSavings').textContent = cumulativeSavings.toFixed(0);
    const ordersContainer = document.getElementById('ordersContainer');
    ordersContainer.innerHTML = ''; // Clear previous orders

    if (orderHistory.length === 0) {
        ordersContainer.innerHTML = '<div class="no-orders-message" id="noOrdersMessage">No orders placed yet.</div>';
        document.getElementById('noOrdersMessage').style.display = 'block'; // Ensure message is visible
        return;
    } else {
        document.getElementById('noOrdersMessage').style.display = 'none'; // Hide message if orders exist
    }

    orderHistory.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-item-card';
        orderCard.innerHTML = `
            <div class="order-header">
                <span>Order ID: ${order.id}</span>
                <span>Date: ${order.date}</span>
            </div>
            <ul class="order-details-list">
                <li><strong>Total:</strong> ${order.total}</li>
                <li><strong>Savings:</strong> ₹${order.savings.toFixed(0)}</li>
                <li><strong>Ordered From:</strong> ${order.orderedFrom}</li>
                <li><strong>Items:</strong></li>
                <ul>
                    ${order.items.map(item => `
                        <li>- ${item.name} (x${item.quantity}) from ${item.seller} @ ₹${item.price} each (Max Original: ₹${item.originalPrice}, Saved: ₹${((item.originalPrice - item.price) * item.quantity).toFixed(0)})</li>
                    `).join('')}
                </ul>
            </ul>
        `;
        ordersContainer.appendChild(orderCard);
    });
    updateProStatusDisplay(); // Update pro status display in profile too
}

// Activates Pro subscription
function activatePro() {
    isProUser = true;
    showCartMessage('🎉 You are now a PriceWise Pro user!', false);
    updateProStatusDisplay(); // Update UI everywhere
    showPage('home'); // Go back to home to see changes
}

// Updates Pro status message and button visibility
function updateProStatusDisplay() {
    const goProBtn = document.getElementById('goProBtn');
    const proActiveMessage = document.getElementById('proActiveMessage');
    const proStatusProfile = document.getElementById('proStatusMessage');

    if (isProUser) {
        if (goProBtn) goProBtn.style.display = 'none';
        if (proActiveMessage) proActiveMessage.style.display = 'block';
        if (proStatusProfile) proStatusProfile.textContent = 'Pro User: Active ✅';
        if (proStatusProfile) proStatusProfile.style.color = '#4CAF50';
    } else {
        if (goProBtn) {
            goProBtn.style.display = 'block';
            goProBtn.textContent = 'Go Pro Now!';
            goProBtn.disabled = false;
        }
        if (proActiveMessage) proActiveMessage.style.display = 'none';
        if (proStatusProfile) proStatusProfile.textContent = 'Pro User: Inactive ❌';
        if (proStatusProfile) proStatusProfile.style.color = '#f44336';
    }
    // Re-render products to show/hide pro features on product cards
    if (currentPage === 'home' || currentPage === 'categoryProducts') {
        // If on home or category page, regenerate with correct pro features
        const productsToDisplay = currentPage === 'home' ? products : products.filter(p => p.category === document.getElementById('categoryPageTitle').textContent.replace(' Products', ''));
        generateProducts(productsToDisplay, currentPage === 'home' ? 'productsGrid' : 'categoryProductsGrid');
    }
}
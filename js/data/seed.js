// Starter content shown until the admin edits the site.
const SEED = {
 "cats": [
  {
   "name": "Breakfast",
   "plateCustomizer": {
    "groups": [
     { "group": "Bread and pastry", "items": ["Croissant with powdered sugar", "French toast (2 slices)", "Toast bread (2 slices)"] },
     { "group": "Eggs and meat", "items": ["Scrambled eggs", "Fried eggs (2)", "Boiled egg", "Sausage links (3)", "Bacon"] },
     { "group": "East African favourites", "items": ["Chapati", "Samosa"] },
     { "group": "Sides and spreads", "items": ["Fresh mixed berries", "Granola with strawberries", "Butter", "Berry jam"] },
     { "group": "Drinks", "items": ["Orange juice", "Coffee with milk foam", "Black coffee"] }
    ]
   },
   "items": [
    {
     "id": "s1",
     "name": "Classic breakfast plate",
     "desc": "Eggs, sausage, toast and fresh fruit",
     "price": "",
     "img": "assets/images/Classic breakfast plate.jpg"
    },
    {
     "id": "s2",
     "name": "Pancake stack",
     "desc": "Honey, banana and cream",
     "price": "",
     "img": "assets/images/Pancake stack.jpg"
    },
    {
     "id": "s3",
     "name": "Chapati & eggs",
     "desc": "Rolled fresh, served warm",
     "price": "",
     "img": "assets/images/Chapati & eggs.jpg"
    }
   ]
  },
  {
   "name": "Lunch",
   "plateCustomizer": { "groups": [] },
   "items": [
    {
     "id": "s4",
     "name": "Grilled chicken plate",
     "desc": "Seasoned rice and kachumbari",
     "price": "",
     "img": "assets/images/Grilled chicken plate.jpg"
    },
    {
     "id": "s5",
     "name": "Local buffet",
     "desc": "Matoke, beans, greens and stew",
     "price": "",
     "img": "assets/images/Local buffet.jpg"
    },
    {
     "id": "s6",
     "name": "Garden salad bowl",
     "desc": "Seasonal vegetables and house dressing",
     "price": "",
     "img": "assets/images/Garden salad bowl.jpg"
    }
   ]
  },
  {
   "name": "Fruits",
   "items": [
    {
     "id": "s7",
     "name": "Fresh fruit platter",
     "desc": "Pineapple, watermelon, mango, passion fruit",
     "price": "",
     "img": "assets/images/Fresh fruit platter.jpg"
    },
    {
     "id": "s8",
     "name": "Fruit cups",
     "desc": "Individual servings for events",
     "price": "",
     "img": "assets/images/Fruit cups.jpg"
    },
    {
     "id": "s9",
     "name": "Smoothies",
     "desc": "Blended to order",
     "price": "",
     "img": "assets/images/Smoothies.jpg"
    }
   ]
  },
  {
   "name": "Snacks",
   "items": [
    {
     "id": "s10",
     "name": "Samosas",
     "desc": "Beef or vegetable",
     "price": "",
     "img": "assets/images/Samosas.jpg"
    },
    {
     "id": "s11",
     "name": "Mini sandwiches",
     "desc": "Finger-food trays",
     "price": "",
     "img": "assets/images/Mini sandwiches.jpg"
    },
    {
     "id": "s12",
     "name": "Spring rolls",
     "desc": "Crisp with sweet chili dip",
     "price": "",
     "img": "assets/images/Spring rolls.jpg"
    }
   ]
  },
  {
   "name": "Tea",
   "items": [
    {
     "id": "s13",
     "name": "Spiced tea",
     "desc": "Ginger and cardamom",
     "price": "",
     "img": "assets/images/Spiced tea.jpg"
    },
    {
     "id": "s14",
     "name": "Afternoon tea set",
     "desc": "Tea with pastries",
     "price": "",
     "img": "assets/images/Afternoon tea set.jpg"
    },
    {
     "id": "s15",
     "name": "Coffee & herbal",
     "desc": "Hot or iced",
     "price": "",
     "img": "assets/images/Coffee & herbal.jpg"
    }
   ]
  },
  {
   "name": "Dessert",
   "items": [
    {
     "id": "s16",
     "name": "Celebration cake",
     "desc": "Custom made",
     "price": "",
     "img": "assets/images/Celebration cake.jpg"
    },
    {
     "id": "s17",
     "name": "Cupcakes & cookies",
     "desc": "By the dozen",
     "price": "",
     "img": "assets/images/Cupcakes & cookies.jpg"
    },
    {
     "id": "s18",
     "name": "Fruit tarts",
     "desc": "Light custard and berries",
     "price": "",
     "img": "assets/images/Fruit tarts.jpg"
    }
   ]
  },
  {
   "name": "Other meals",
   "items": [
    {
     "id": "s19",
     "name": "Dinner buffet",
     "desc": "Rotating mains and sides",
     "price": "",
     "img": "assets/images/Dinner buffet.jpg"
    },
    {
     "id": "s20",
     "name": "Grill & BBQ",
     "desc": "Perfect for outdoor events",
     "price": "",
     "img": "assets/images/Grill & BBQ.jpg"
    },
    {
     "id": "s21",
     "name": "Custom menus",
     "desc": "Tell us your idea",
     "price": "",
     "img": "assets/images/Custom menus.jpg"
    }
   ]
  }
 ],
 "site": {
  "name": "Table & Taste",
  "wa": "",
  "email": "hello@example.com",
  "addr": "Your street, Kampala",
  "fb": "https://www.facebook.com/",
  "ig": "https://www.instagram.com/",
  "gg": "https://www.google.com/maps",
  "video": "assets/video/table-and-taste-chef-hero.mp4",
  "hero": "assets/images/hero.jpg",
  "gal": [
   "assets/images/1.jpg",
   "assets/images/2.jpg",
   "assets/images/3.jpg",
   "assets/images/5.jpg",
   "assets/images/6.jpg"
  ]
 },
 "pastries": [
  {
   "id": "p1",
   "name": "Baklava",
   "desc": "Flaky layers, crushed nuts and honey syrup"
  },
  {
   "id": "p2",
   "name": "Galaktoboureko",
   "desc": "Soft custard in crisp golden phyllo"
  },
  {
   "id": "p3",
   "name": "Kataifi",
   "desc": "Shredded pastry wrapped around warm spiced nuts"
  },
  {
   "id": "p4",
   "name": "Loukoumades",
   "desc": "Light honey puffs with cinnamon"
  },
  {
   "id": "p5",
   "name": "Melomakarona",
   "desc": "Soft honey cookies with orange and walnut"
  },
  {
   "id": "p6",
   "name": "Koulourakia",
   "desc": "Buttery twists, not too sweet"
  }
 ]
};

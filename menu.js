// Dish, price, full price or fixed serving, description, optional vegetarian flag.
// All amounts are in rupees. A null price means MRP.
const categories = [
  ["momos", "Momos", [
    ["Veg Steam Momos",70,110,"Soft steamed dumplings with a savoury vegetable filling."],
    ["Veg Fried Momos",80,120,"A golden, crisp shell around a tender vegetable centre."],
    ["Veg Kurkure Momos",100,150,"Vegetable momos wrapped in a crunchy crumb coating."],
    ["Steam Paneer Momos",80,120,"Delicate steamed parcels filled with soft, seasoned paneer."],
    ["Paneer Fried Momos",100,140,"Crisp fried dumplings with a mellow paneer filling."],
    ["Paneer Kurkure Momos",120,180,"A crunchy outer layer gives way to soft paneer."],
    ["Veg Gravy Momos",100,160,"Vegetable dumplings coated in a rich, savoury gravy."],
    ["Paneer Malai Momos",120,180,"Paneer-filled momos finished with a smooth malai sauce."]
  ]],
  ["tandoori", "Tandoori", [
    ["Paneer Tikka",180,280,"Marinated paneer cubes roasted until lightly charred."],
    ["Malai Paneer Tikka",190,300,"Soft paneer in a creamy marinade with a gentle smoky finish."],
    ["Malai Chaap",150,240,"Tender chaap in a mild, creamy malai marinade."],
    ["Afghani Chaap",160,250,"Mellow, richly seasoned chaap with charred edges."],
    ["Masala Chaap",120,200,"Tandoor-roasted chaap with a bold masala coating."],
    ["Veg Kebab",120,"2 rolls","Two rolls filled with seasoned vegetable kebabs."],
    ["Chicken Malai Tikka",180,320,"Creamy marinated chicken with a light tandoor char.",false],
    ["Chicken Malai Tikka Roll",200,350,"Soft rolls filled with smoky chicken malai tikka.",false],
    ["Chicken Masala Tikka",170,300,"Chicken tikka roasted in a bold, spiced marinade.",false],
    ["Chicken Masala Tikka Roll",180,320,"Spiced chicken tikka wrapped in a soft roll.",false],
    ["Chicken Tangadi",160,"2 pieces","A pair of chicken drumsticks roasted in the tandoor.",false],
    ["Chicken Seekh Kebab",150,"2 rolls","Two rolls of grilled, spiced minced chicken kebab.",false]
  ]],
  ["noodles", "Noodles", [
    ["Veg Noodles",80,140,"Wok-tossed noodles with a medley of crisp vegetables."],
    ["Veg Singapoori Noodles",100,180,"Vegetable noodles tossed with aromatic Singapore-style spices."],
    ["Garlic Noodles",100,180,"Wok-fried noodles with a fragrant garlic finish."]
  ]],
  ["fast-food", "Fast Food", [
    ["Chilli Paneer",150,280,"Paneer tossed with peppers in a punchy chilli sauce."],
    ["Veg Manchurian",120,230,"Savoury vegetable balls coated in Manchurian sauce."],
    ["Chilli Potato",100,180,"Crisp potato strips tossed in a tangy chilli glaze."],
    ["Honey Chilli Potato",120,200,"Golden potato strips with a sweet and spicy honey glaze."],
    ["French Fries",80,140,"Golden potato fries with fluffy centres and crisp edges."],
    ["Cheesy French Fries",100,180,"Crisp fries topped with a creamy cheese sauce."],
    ["Peri-Peri Fries",90,150,"Golden fries dusted with tangy peri-peri seasoning."],
    ["Spring Roll",130,"2 rolls","Crisp pastry rolls filled with seasoned vegetables."],
    ["Kurkure Spring Roll",160,"2 rolls","Vegetable spring rolls with an extra-crunchy coating."]
  ]],
  ["starters", "Starters", [
    ["Crispy Corn",100,180,"Golden, crisp corn kernels tossed with savoury seasoning."],
    ["Peanut Masala",100,"Full","Crunchy peanuts tossed with a tangy masala mix."],
    ["Cheese Ball",150,"8 pieces","Crisp golden shells with warm, melting cheese centres."]
  ]],
  ["pasta", "Pasta", [
    ["Mix Sauce Pasta",120,200,"Pasta tossed in a creamy blend of red and white sauces."],
    ["White Sauce Pasta",100,180,"A mild, velvety white sauce coats each bite of pasta."],
    ["Red Sauce Pasta",100,180,"Pasta tossed in a bright, tangy tomato sauce."]
  ]],
  ["drinks", "Drinks", [
    ["Cold Coffee",90,"1 glass","A chilled, creamy coffee with a smooth finish."],
    ["Cold Drinks",null,"At MRP","Ask us for the chilled soft drinks available today."]
  ]]
];

const dishes = categories.flatMap(([category, categoryName, rows]) =>
  rows.map(([name, price, other, description, veg = true]) => ({
    name, category, categoryName, description, veg,
    portions: typeof other === 'number'
      ? [['Half', price], ['Full', other]]
      : [[other, price]]
  }))
);

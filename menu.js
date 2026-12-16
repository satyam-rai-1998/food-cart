// Prices are in rupees. Two prices mean half and full. A null price means MRP.
const categories = [
  ['momos', 'Momos', [
    ['Veg Steam Momos', 70, 110],
    ['Veg Fried Momos', 80, 120],
    ['Veg Kurkure Momos', 100, 150],
    ['Steam Paneer Momos', 80, 120],
    ['Paneer Fried Momos', 100, 140],
    ['Paneer Kurkure Momos', 120, 180],
    ['Veg Gravy Momos', 100, 160],
    ['Paneer Malai Momos', 120, 180]
  ]],
  ['tandoori', 'Tandoori', [
    ['Paneer Tikka', 180, 280],
    ['Malai Paneer Tikka', 190, 300],
    ['Malai Chaap', 150, 240],
    ['Afghani Chaap', 160, 250],
    ['Masala Chaap', 120, 200],
    ['Veg Kebab', 120, '2 rolls'],
    ['Chicken Malai Tikka', 180, 320],
    ['Chicken Malai Tikka Roll', 200, 350],
    ['Chicken Masala Tikka', 170, 300],
    ['Chicken Masala Tikka Roll', 180, 320],
    ['Chicken Tangadi', 160, '2 pieces'],
    ['Chicken Seekh Kebab', 150, '2 rolls']
  ]],
  ['noodles', 'Noodles', [
    ['Veg Noodles', 80, 140],
    ['Veg Singapoori Noodles', 100, 180],
    ['Garlic Noodles', 100, 180]
  ]],
  ['fast-food', 'Fast Food', [
    ['Chilli Paneer', 150, 280],
    ['Veg Manchurian', 120, 230],
    ['Chilli Potato', 100, 180],
    ['Honey Chilli Potato', 120, 200],
    ['French Fries', 80, 140],
    ['Cheesy French Fries', 100, 180],
    ['Peri-Peri Fries', 90, 150],
    ['Spring Roll', 130, '2 rolls'],
    ['Kurkure Spring Roll', 160, '2 rolls']
  ]],
  ['starters', 'Starters', [
    ['Crispy Corn', 100, 180],
    ['Peanut Masala', 100, 'Full'],
    ['Cheese Ball', 150, '8 pieces']
  ]],
  ['pasta', 'Pasta', [
    ['Mix Sauce Pasta', 120, 200],
    ['White Sauce Pasta', 100, 180],
    ['Red Sauce Pasta', 100, 180]
  ]],
  ['drinks', 'Drinks', [
    ['Cold Coffee', 90, '1 glass'],
    ['Cold Drinks', null, 'At MRP']
  ]]
];

const dishes = categories.flatMap(([category, categoryName, rows]) =>
  rows.map(([name, price, other]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name, category, categoryName, veg: !name.startsWith('Chicken'),
    options: typeof other === 'number'
      ? [['Half', price], ['Full', other]]
      : [[other, price]]
  }))
);
const cartDetails = {
  name: 'Wok & Wings',
  phone: '96547 79392',
  secondPhone: '80761 91716',
  address: 'Village Rasulpur, UER-2 Highway, Ghevra Mor, Delhi – 110081',
  hours: '6 PM – 11 PM'
};

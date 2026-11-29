export const px = (id: number, w = 800, h = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  heroBg: px(10244848, 1920, 1100),
  bigBen: px(15156245, 600, 900),
  taj: px(11570405, 700, 1000),
  istanbul: px(39070540, 600, 900),
  colosseum: px(15562413, 700, 900),
  egypt: px(27524181, 700, 900),
  tajArch: px(19867662, 800, 600),
  blueMosque: px(18829050, 700, 900),
  eiffel: px(30379456, 800, 600),
  cn: px(33338749, 800, 600),
  wat: px(30970845, 800, 600),
  pakistan: px(11171970, 700, 1100),
  balloons: px(9896355, 1800, 700),
  thaiDeal: px(20368318, 700, 900),
  parisDeal: px(41213704, 700, 900),
};

export type Deal = {
  id: number;
  title: string;
  country: string;
  days: string;
  perk: string;
  stay: string;
  price: number;
  old: number;
  off: number;
  img: string;
};

export const deals: Deal[] = [
  { id: 1, title: "Italy Colosseum", country: "Italy", days: "5 Days / 4 Nights", perk: "Luxury Stay | Breakfast", stay: "", price: 499, old: 699, off: 30, img: IMG.colosseum },
  { id: 2, title: "Egypt Pyramids", country: "Egypt", days: "4 Days / 3 Nights", perk: "5 Star Hotel | Breakfast", stay: "", price: 399, old: 599, off: 25, img: IMG.egypt },
  { id: 3, title: "Taj Mahal", country: "India", days: "3 Days / 2 Nights", perk: "Luxury Stay | Breakfast", stay: "", price: 299, old: 699, off: 20, img: IMG.taj },
  { id: 4, title: "Istanbul Mosque", country: "Turkiye", days: "5 Days / 4 Nights", perk: "4 Star Hotel | Breakfast", stay: "", price: 499, old: 699, off: 35, img: IMG.blueMosque },
  { id: 5, title: "Paris Eiffel", country: "France", days: "6 Days / 5 Nights", perk: "Boutique Hotel | Breakfast", stay: "", price: 649, old: 899, off: 28, img: IMG.parisDeal },
  { id: 6, title: "Bangkok Wat Arun", country: "Thailand", days: "7 Days / 6 Nights", perk: "Beach Resort | All Meals", stay: "", price: 449, old: 650, off: 31, img: IMG.thaiDeal },
];

export const destinations = [
  { country: "INDIA", place: "Taj Mahal", img: IMG.tajArch },
  { country: "FRANCE", place: "Eiffel Tower", img: IMG.eiffel },
  { country: "TURKIYE", place: "Hagia Sophia", img: IMG.istanbul },
  { country: "ITALY", place: "Colosseum", img: IMG.colosseum },
  { country: "CANADA", place: "CN Tower", img: IMG.cn },
  { country: "THAILAND", place: "Wat Arun Temple", img: IMG.wat },
];

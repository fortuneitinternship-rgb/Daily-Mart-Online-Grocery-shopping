const products = [
  {
    id: 1,
    name: "Potato Chips",
    price: 20,
    oldPrice: 30,
    rating: 4.2,
    discount: "33% OFF",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400",
  },
  {
    id: 2,
    name: "Basmati Rice 5kg",
    price: 250,
    oldPrice: 320,
    rating: 4.5,
    discount: "22% OFF",
    category: "Rice & Dal",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
  },
  {
    id: 3,
    name: "Wheat Flour 1kg",
    price: 40,
    oldPrice: 55,
    rating: 4.3,
    discount: "27% OFF",
    category: "Flours",
    image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=400",
  },
  {
    id: 4,
    name: "Shampoo 200ml",
    price: 120,
    oldPrice: 160,
    rating: 4.1,
    discount: "25% OFF",
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400",
  },
  {
    id: 5,
    name: "Fresh Vegetables",
    price: 60,
    oldPrice: 80,
    rating: 4.4,
    discount: "25% OFF",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
  },
  {
    id: 6,
    name: "Fresh Apples",
    price: 100,
    oldPrice: 130,
    rating: 4.5,
    discount: "23% OFF",
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400",
  },
  {
    id: 7,
    name: "Milk",
    price: 30,
    oldPrice: 40,
    rating: 4.3,
    discount: "25% OFF",
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400",
  },
  {
    id: 8,
    name: "Dry Fruits",
    price: 180,
    oldPrice: 220,
    rating: 4.6,
    discount: "18% OFF",
    category: "Dry Fruits",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400",
  },
  {
    id: 101,
    name: "Santoor Sandal & Turmeric Soap",
    brand: "Santoor",
    category: "Personal Care",
    price: 38,
    oldPrice: 45,
    rating: 4.5,
    discount: "15% OFF",
    image:
      "https://www.jiomart.com/images/product/original/490003849/santoor-sandal-turmeric-soap-100-g-product-images-o490003849-p490003849-0-202507291831.jpg?im=Resize%3D%28420%2C420%29",
  },

  {
    id: 103,
    name: "Medimix Ayurvedic Soap",
    brand: "Medimix",
    category: "Personal Care",
    price: 55,
    oldPrice: 65,
    rating: 4.4,
    discount: "15% OFF",
    image:
      "https://images.apollo247.in/pub/media/catalog/product/M/E/MED0318_1_1.jpg?tr=w-400%2Cq-80%2Cf-webp%2Cc-at_max",
  },

  {
    id: 104,
    name: "Mysore Sandal Soap 75g",
    brand: "Mysore Sandal",
    category: "Personal Care",
    price: 42,
    oldPrice: 48,
    rating: 4.6,
    discount: "12% OFF",
    image: "https://i.ebayimg.com/images/g/bXMAAOSwNZpmo0S5/s-l1200.jpg",
  },

  {
    id: 201,
    name: "Lay's Classic Salted Chips",
    brand: "Lay's",
    category: "Chips",
    price: 20,
    oldPrice: 25,
    rating: 4.5,
    discount: "20% OFF",
    image:
      "https://www.zipgro.in/cdn/shop/files/rn-image_picker_lib_temp_c93a41ae-6d0e-4bce-b8bc-dee2808528bd.png?v=1779262889&width=1445",
  },
  {
    id: 202,
    name: "Kurkure Masala Munch",
    brand: "Kurkure",
    category: "Chips",
    price: 20,
    oldPrice: 25,
    rating: 4.4,
    discount: "20% OFF",
    image:
      "https://desigros.com/cdn/shop/files/KURKURE-MASALA-MUNCH-90G.jpg?v=1746884843&width=1214",
  },

  // CHOCOLATES
  {
    id: 203,
    name: "Cadbury Dairy Milk Chocolate",
    brand: "Cadbury",
    category: "Chocolates",
    price: 40,
    oldPrice: 45,
    rating: 4.8,
    discount: "11% OFF",
    image:
      "https://www.starquik.com/cdn/shop/files/SQ101420_FOP_7f4fa576-a482-442d-9911-051d0db6be4a.jpg?v=1776847270",
  },
  {
    id: 204,
    name: "Nestle KitKat Chocolate",
    brand: "KitKat",
    category: "Chocolates",
    price: 20,
    oldPrice: 25,
    rating: 4.6,
    discount: "20% OFF",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D70%2Cmetadata%3Dnone%2Cw%3D1080/da/cms-assets/cms/product/da99cc95-bd83-4d70-bd80-6d348c1784c8.png?bg_token=color.background.quaternary",
  },

  // BISCUITS
  {
    id: 205,
    name: "Parle-G Original Biscuits",
    brand: "Parle",
    category: "Biscuits",
    price: 10,
    oldPrice: 12,
    rating: 4.7,
    discount: "17% OFF",
    image:
      "https://img.buzzfeed.com/buzzfeed-static/static/2021-05/6/18/asset/915d29b0e633/sub-buzz-478-1620327238-8.jpg",
  },
  {
    id: 206,
    name: "Britannia Good Day Butter Cookies",
    brand: "Britannia",
    category: "Biscuits",
    price: 20,
    oldPrice: 25,
    rating: 4.5,
    discount: "20% OFF",
    image:
      "https://img.clevup.in/299510/britannia-good-day-1743834001945_SKU-1383_0.jpg?format=webp&width=600",
  },

  // SHAMPOOS
  {
    id: 207,
    name: "Clinic Plus Health Shampoo",
    brand: "Clinic Plus",
    category: "Shampoo",
    price: 120,
    oldPrice: 140,
    rating: 4.5,
    discount: "14% OFF",
    image:
      "https://www.bbassets.com/media/uploads/p/xl/40196925_4-clinic-plus-strength-shine-with-egg-protein-shampoo.jpg",
  },
  {
    id: 208,
    name: "Chik Thick & Glossy Black Shampoo",
    brand: "Chik",
    category: "Shampoo",
    price: 2,
    oldPrice: 3,
    rating: 4.3,
    discount: "33% OFF",
    image: "https://cdn.dotpe.in/longtail/store-items/6732496/OA3cAfN5.jpeg",
  },
  // MORE CHIPS AND SNACKS

  {
    id: 401,
    name: "Doritos Sweet Chilli Chips",
    brand: "Doritos",
    category: "Chips",
    price: 20,
    oldPrice: 25,
    rating: 4.5,
    image:
      "https://www.jiomart.com/images/product/original/490001321/doritos-sweet-chilli-flavour-nachos-60-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 402,
    name: "Bingo Mad Angles",
    brand: "Bingo",
    category: "Chips",
    price: 20,
    oldPrice: 25,
    rating: 4.4,
    image:
      "https://www.jiomart.com/images/product/original/490001325/bingo-mad-angles-achaari-masti-72-g-product-images-o490001325-p490001325-0-202203150719.jpg",
  },
  {
    id: 403,
    name: "Haldiram's Aloo Bhujia",
    brand: "Haldiram's",
    category: "Snacks",
    price: 45,
    oldPrice: 50,
    rating: 4.6,
    image:
      "https://www.jiomart.com/images/product/original/490001321/haldirams-aloo-bhujia-200-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },

  // MORE CHOCOLATES

  {
    id: 404,
    name: "Cadbury 5 Star Chocolate",
    brand: "Cadbury",
    category: "Chocolates",
    price: 20,
    oldPrice: 25,
    rating: 4.6,
    image:
      "https://www.jiomart.com/images/product/original/490001321/cadbury-5-star-chocolate-bar-38-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 405,
    name: "Nestle Munch Chocolate",
    brand: "Nestle",
    category: "Chocolates",
    price: 10,
    oldPrice: 12,
    rating: 4.5,
    image:
      "https://www.jiomart.com/images/product/original/490001321/nestle-munch-crunchy-chocolate-11-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 406,
    name: "Cadbury Gems",
    brand: "Cadbury",
    category: "Chocolates",
    price: 10,
    oldPrice: 10,
    rating: 4.7,
    image:
      "https://www.jiomart.com/images/product/original/490001321/cadbury-gems-chocolate-9-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },

  // MORE BISCUITS

  {
    id: 407,
    name: "Britannia Bourbon Biscuits",
    brand: "Britannia",
    category: "Biscuits",
    price: 30,
    oldPrice: 35,
    rating: 4.5,
    image:
      "https://www.jiomart.com/images/product/original/490001321/britannia-bourbon-the-original-chocolate-cream-biscuits-150-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 408,
    name: "Sunfeast Dark Fantasy",
    brand: "Sunfeast",
    category: "Biscuits",
    price: 40,
    oldPrice: 45,
    rating: 4.8,
    image:
      "https://www.jiomart.com/images/product/original/490001321/sunfeast-dark-fantasy-choco-fills-75-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 409,
    name: "Parle Hide & Seek",
    brand: "Parle",
    category: "Biscuits",
    price: 30,
    oldPrice: 35,
    rating: 4.6,
    image:
      "https://www.jiomart.com/images/product/original/490001321/parle-hide-seek-chocolate-chip-cookies-100-g-product-images-o490001321-p490001321-0-202203150719.jpg",
  },

  // MORE SHAMPOOS

  {
    id: 410,
    name: "Sunsilk Black Shine Shampoo",
    brand: "Sunsilk",
    category: "Shampoo",
    price: 55,
    oldPrice: 65,
    rating: 4.5,
    image:
      "https://www.jiomart.com/images/product/original/490001321/sunsilk-stunning-black-shine-shampoo-80-ml-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 411,
    name: "Dove Intense Repair Shampoo",
    brand: "Dove",
    category: "Shampoo",
    price: 110,
    oldPrice: 125,
    rating: 4.7,
    image:
      "https://www.jiomart.com/images/product/original/490001321/dove-intense-repair-shampoo-180-ml-product-images-o490001321-p490001321-0-202203150719.jpg",
  },
  {
    id: 412,
    name: "Clinic Plus Shampoo",
    brand: "Clinic Plus",
    category: "Shampoo",
    price: 120,
    oldPrice: 140,
    rating: 4.5,
    image:
      "https://www.bbassets.com/media/uploads/p/l/40019013_14-clinic-plus-strong-long-health-shampoo.jpg",
  },
  // CHIPS
  {
    id: 413,
    name: "Lay's Classic Chips",
    brand: "Lay's",
    category: "Chips",
    price: 20,
    oldPrice: 25,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500",
  },

  // CHOCOLATES
  {
    id: 414,
    name: "Chocolate Bar",
    brand: "Cadbury",
    category: "Chocolates",
    price: 40,
    oldPrice: 45,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500",
  },

  // BISCUITS
  {
    id: 415,
    name: "Chocolate Biscuits",
    brand: "Britannia",
    category: "Biscuits",
    price: 30,
    oldPrice: 35,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500",
  },

  // SHAMPOO
  {
    id: 416,
    name: "Shampoo",
    brand: "Dove",
    category: "Shampoo",
    price: 110,
    oldPrice: 125,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
  },
];

export default products;

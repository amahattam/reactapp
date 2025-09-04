import product1Img from '../images/gallery1.jpg';
import product2Img from '../images/gallery2.jpg';
import product3Img from '../images/gallery3.jpg';
import product4Img from '../images/gallery4.jpg';
import product5Img from '../images/gallery5.jpg';
import product6Img from '../images/gallery6.jpg';



const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 1200,
    images: [product1Img, product2Img, product3Img],
    description: 'Powerful laptop for all your needs.',
    categories: ['Category 1', 'Electronics'],
    colors: ['Red', 'Black', 'White'],
    sizes: ['S', 'M', 'XL', 'XXL'],
  },
  {
    id: 2,
    name: 'Mouse',
    price: 25,
    images: [product2Img, product3Img, product4Img],
    description: 'Ergonomic mouse for comfortable use.',
    categories: ['Category 1', 'Accessories'],
  },
  {
    id: 3,
    name: 'Keyboard',
    price: 75,
    images: [product3Img, product4Img, product5Img],
    description: 'Mechanical keyboard with RGB lighting.',
    categories: ['Category 2', 'Accessories'],
  },
  {
    id: 4,
    name: 'Monitor',
    price: 300,
    images: [product4Img, product5Img, product6Img],
    description: 'High-resolution monitor for crisp visuals.',
    categories: ['Category 2', 'Electronics'],
  },
  {
    id: 5,
    name: 'Desk Chair',
    price: 150,
    images: [product5Img, product6Img, product1Img],
    description: 'Comfortable ergonomic desk chair.',
    categories: ['Category 3', 'Furniture'],
  },
  {
    id: 6,
    name: 'Desk Lamp',
    price: 40,
    images: [product6Img, product1Img, product2Img],
    description: 'Adjustable LED desk lamp.',
    categories: ['Category 3', 'Home Office'],
  },
  {
    id: 7,
    name: 'Product X',
    price: 50,
    images: [product1Img, product2Img, product3Img],
    description: 'A versatile new product with various options.',
    categories: ['New Arrivals', 'Apparel'],
    colors: ['Red', 'Green', 'Black'],
    sizes: ['S', 'M', 'X'],
  },
];

export default products;
import { PRODUCTS } from './src/lib/products';

function testProducts() {
  console.log('Testing Products Data...');
  if (PRODUCTS.length >= 4) {
    console.log('✅ Products data loaded correctly');
  } else {
    throw new Error('❌ Products data is incomplete');
  }
}

try {
  testProducts();
  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}

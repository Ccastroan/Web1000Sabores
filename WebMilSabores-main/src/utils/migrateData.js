import { productos } from './productData'; // Import the product data
import { addProduct } from '../services/productService'; // Import the service function

const migrateProducts = async () => {
  console.log('Starting product migration...');
  
  for (const producto of productos) {
    // Create a new product object without the id since Firestore will generate its own
    const { id, ...productData } = producto; // Remove id from the product data
    
    try {
      // Add the product to Firestore (without the id field)
      const docId = await addProduct(productData);
      console.log(`Product "${producto.nombre}" migrated successfully with ID: ${docId}`);
    } catch (error) {
      console.error(`Error migrating product "${producto.nombre}":`, error);
    }
  }
  
  console.log('Product migration completed!');
};

// Run the migration
migrateProducts();

export default migrateProducts;
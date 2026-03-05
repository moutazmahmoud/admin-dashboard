export const addProduct = async (productData: any, _imageFile: File | null) => {
  try {
    console.log("Adding product with data:", productData);
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
};

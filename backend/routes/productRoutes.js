// external libraries
import express from 'express';
import asyncHandler from '../middleware/asyncHandler.js';
import {
  getProducts,
  getTopRatedProducts,
  getProductById,
  createProduct,
  updateProduct,
  createProductReview,
  deleteProduct,
} from '../controller/productController.js';
import { uploadProductImage } from '../middleware/productImageUpload.js';
import checkObjectId from '../middleware/checkObjectId.js';
import { admin, protect } from '../middleware/authMiddleware.js';

const router = express.Router();


// route to get all products
router
  .route('/')
  .get(asyncHandler(getProducts))
  .post(protect, admin, uploadProductImage, createProduct);
router.route('/top-rated').get(asyncHandler(getTopRatedProducts));
router
  .route('/:id')
  .get(checkObjectId, asyncHandler(getProductById))
  .put(protect, admin, uploadProductImage,checkObjectId, asyncHandler(updateProduct))
  .delete(protect, admin, deleteProduct);
router.route('/:id/reviews').post(protect,checkObjectId, asyncHandler(createProductReview));

export default router;
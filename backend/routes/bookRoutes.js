import express from 'express';
import {getAllBooks,addBook,deleteBook,updateBook} from '../controllers/bookController.js';
import { authenticateToken,adminOnly } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', getAllBooks);
router.post('/', authenticateToken, adminOnly, addBook);
router.delete('/:id', authenticateToken, adminOnly, deleteBook);
router.put('/:id', authenticateToken, adminOnly, updateBook);
export default router;

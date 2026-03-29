const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');   // ✅ FIXED
const roleMiddleware = require('../middleware/roleMiddleware');   // ✅ FIXED

// Profile
router.get('/profile', authMiddleware, userController.getProfile);
router.put('/profile', authMiddleware, userController.updateProfile);

// Admin only
router.get(
  '/',
  authMiddleware,
  roleMiddleware(['Super Admin', 'Admin', 'Project Head', 'Project Lead', 'Team Member']),
  userController.getUsers
);

router.post(
  '/',
  authMiddleware,
  roleMiddleware(['Super Admin']),
  userController.createUser
);

router.put(
  '/:id',
  authMiddleware,
  roleMiddleware(['Super Admin']),
  userController.updateUser
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['Super Admin']),
  userController.deleteUser
);

module.exports = router;
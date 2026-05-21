const express = require("express");
const router = express.Router();

const {
  createCategory,
  getAllCategories,
  getOneCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryControllers.js");

const { protectAdmin } = require("../middlewares/adminAuthMiddleware.js");

router.route("/").post(protectAdmin, createCategory);
router.route("/all").get(getAllCategories);
router
  .route("/:id")
  .get(protectAdmin, getOneCategory)
  .put(protectAdmin, updateCategory)
  .delete(protectAdmin, deleteCategory);

module.exports = router;

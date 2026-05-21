const express = require("express");
const router = express.Router();

const {
  createDish,
  getAllDishes,
  getOneDish,
  updateDish,
  deleteDish,
  rateDish,
} = require("../controllers/dishControllers.js");

const { protectAdmin } = require("../middlewares/adminAuthMiddleware.js");
const { protect } = require("../middlewares/authMiddleware.js");

// routes
router.route("/").post(protectAdmin, createDish);
router.route("/all").get(getAllDishes);

router
  .route("/:id")
  .get(getOneDish)
  .put(protectAdmin, updateDish)
  .delete(protectAdmin, deleteDish);

router.route("/:id/rate").post(protect, rateDish);

module.exports = router;

const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { addProduct, getProducts } = require("../controllers/productController");

// route used by frontend when seller adds a product
router.post("/add", auth, role("seller"), addProduct);
// original root route maintained for compatibility
router.post("/", auth, role("seller"), addProduct);
router.get("/", auth, getProducts);

module.exports = router;


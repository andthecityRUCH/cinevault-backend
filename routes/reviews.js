const router = require("express").Router();
const reviewController = require("../controllers/reviewController");
const auth = require("../middleware/auth");

router.get("/movies/:id/reviews", reviewController.getByMovie);
router.post("/movies/:id/reviews", auth, reviewController.create);
router.put("/reviews/:id", auth, reviewController.update);
router.delete("/reviews/:id", auth, reviewController.remove);

module.exports = router;

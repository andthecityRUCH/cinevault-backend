const router = require("express").Router();
const movieController = require("../controllers/movieController");

router.get("/", movieController.searchOrDiscover);
router.get("/:id", movieController.getMovieDetails);
router.get("/:id/similar", movieController.getSimilar);

module.exports = router;

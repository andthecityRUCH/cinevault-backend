const router = require("express").Router();
const listController = require("../controllers/listController");
const auth = require("../middleware/auth");

router.get("/", auth, listController.getList);
router.post("/add", auth, listController.add);
router.post("/remove", auth, listController.remove);

module.exports = router;

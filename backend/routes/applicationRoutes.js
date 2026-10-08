const express = require("express");

const router = express.Router();

const {
    getApplications,
    getApplication,
    createApplication,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");
const authMiddleware = require("../middleware/authmiddleware");


router.get(
    "/",authMiddleware,
    getApplications
);



router.get(
    "/:id",authMiddleware,
    getApplication
);


router.post(
    "/",authMiddleware,
    createApplication
);


router.put(
    "/:id",authMiddleware,
    updateApplication
);


router.delete(
    "/:id",authMiddleware,
    deleteApplication
);


module.exports = router;
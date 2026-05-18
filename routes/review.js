const express = require('express');
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview} = require("../middleware.js");
const Review = require('../models/review.js');
const Listing = require('../models/listing.js');
const {isLogedIn, isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");



//POST route
router.post("/",isLogedIn,validateReview,wrapAsync(reviewController.createReview ));

//DELETE route
router.delete("/:reviewId",isLogedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview ));

module.exports = router;
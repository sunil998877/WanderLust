const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { validateListing } = require("../middleware.js");
const Listing = require('../models/listing.js');
const { isLogedIn } = require("../middleware.js");
const { isOwner } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
// const {cloudinary} = require("../cloudConfig.js");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post( isLogedIn,upload.single('listing[image]'), 
    validateListing,
    wrapAsync(listingController.createListing));
   
// New route
router.get("/new", isLogedIn, listingController.renderNewForm);

router.get("/search", wrapAsync(async (req, res) => {
    const { q } = req.query; 

    
    if (!q || typeof q !== 'string' || q.trim() === '') {
        
        req.flash("error", "Please enter a valid search term.");
        return res.redirect("/listing");
    }

    const searchTerm = q.trim();


    const listings = await Listing.find({
        $or: [
            { title: { $regex: searchTerm, $options: "i" } },
            { location: { $regex: searchTerm, $options: "i" } }
        ]
    });
    if (listings.length === 0) {
        req.flash("error", "No listings found for your search.");
    }
    res.render("listings/search.ejs", { listings });
}));

router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLogedIn, isOwner,upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
    .delete(isLogedIn, isOwner, wrapAsync(listingController.destroyListing));

//Edit route
router.get("/:id/edit", isLogedIn, isOwner, wrapAsync(listingController.editListing));



module.exports = router;
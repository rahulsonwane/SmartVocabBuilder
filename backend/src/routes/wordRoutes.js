const express = require("express");

const {
  addWord,
  getWords,
  getReviewWords,
  reviewWord
} = require("../controllers/wordController");

const router = express.Router();

router.get("/", getWords);

router.post("/", addWord);

router.get("/review", getReviewWords);

router.put("/review/:id", reviewWord);

module.exports = router;
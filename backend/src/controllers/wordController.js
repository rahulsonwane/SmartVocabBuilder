const Word = require("../models/Word");
const fetchWordData = require("../services/dictionaryService");

const addWord = async (req, res) => {
  try {
    const { word } = req.body;

    if (!word) {
      return res.status(400).json({
        message: "Word is required"
      });
    }

    const existingWord = await Word.findOne({
      word: word.toLowerCase()
    });

    if (existingWord) {
      return res.status(400).json({
        message: "Word already exists"
      });
    }

    const wordData = await fetchWordData(word);

    const newWord = await Word.create({
      word: wordData.word.toLowerCase(),
      definition: wordData.definition,
      example: wordData.example
    });

    res.status(201).json(newWord);
  }catch (error) {
    console.log(error);
  
    res.status(500).json({
      message: error.message
    });
  }
};



const getWords = async (req, res) => {
  try {
    const words = await Word.find().sort({
      createdAt: -1
    });

    res.json({
      words
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getReviewWords = async (req, res) => {
  try {
    const words = await Word.find({
      nextReviewDate: {
        $lte: new Date()
      }
    });

    res.json({
      count: words.length,
      words
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const reviewWord = async (req, res) => {
  try {
    const { id } = req.params;

    const { status, devMode } = req.body;

    const word = await Word.findById(id);

    if (!word) {
      return res.status(404).json({
        message: "Word not found"
      });
    }

    let days = status === "correct" ? 3 : 1;

    if (devMode) {
      days = status === "correct"
        ? 3 / (24 * 60)
        : 1 / (24 * 60);
    }

    const nextDate = new Date();

    nextDate.setMinutes(
      nextDate.getMinutes() + (days * 24 * 60)
    );

    word.nextReviewDate = nextDate;

    await word.save();

    res.json({
      message: "Review updated",
      word
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addWord,
  getWords,
  getReviewWords,
  reviewWord
};
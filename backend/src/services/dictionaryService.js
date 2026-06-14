const axios = require("axios");

const fetchWordData = async (word) => {
  try {
    const response = await axios.get(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    const data = response.data[0];

    return {
      word: data.word,
      definition:
        data.meanings[0]?.definitions[0]?.definition ||
        "No definition found",

      example:
        data.meanings[0]?.definitions[0]?.example ||
        "No example available"
    };
  } catch (error) {
    console.log(error.response?.data || error.message);

    throw new Error("Word not found");
  }
};

module.exports = fetchWordData;
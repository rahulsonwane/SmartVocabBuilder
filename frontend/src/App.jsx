import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API = "http://localhost:5000/api/words";

  const [word, setWord] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [words, setWords] = useState([]);

  const [reviewWords, setReviewWords] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [showAnswer, setShowAnswer] = useState(false);

  const [devMode, setDevMode] = useState(true);

  const fetchWords = async () => {
    try {
      const response = await axios.get(API);

      setWords(response.data.words || []);

    } catch (error) {
      console.log(error);
    }
  };

  const fetchReviewWords = async () => {
    try {
      const response = await axios.get(`${API}/review`);

      setReviewWords(response.data.words || []);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWords();
    fetchReviewWords();
  }, []);

  const addWord = async () => {
    if (!word) return;

    try {
      setLoading(true);

      await axios.post(API, {
        word
      });

      setMessage("Word Added Successfully");

      setWord("");

      fetchWords();
      fetchReviewWords();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Something went wrong"
      );

    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (status) => {
    const currentWord = reviewWords[currentIndex];

    try {
      await axios.put(
        `${API}/review/${currentWord._id}`,
        {
          status,
          devMode
        }
      );

      const updatedWords =
        reviewWords.filter(
          (_, index) => index !== currentIndex
        );

      setReviewWords(updatedWords);

      setShowAnswer(false);

      if (currentIndex >= updatedWords.length) {
        setCurrentIndex(0);
      }

    } catch (error) {
      console.log(error);
    }
  };

  const currentWord = reviewWords[currentIndex];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6">

        <h1 className="text-4xl font-bold text-center mb-8">
          Smart Vocab Builder
        </h1>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter a word"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            className="flex-1 border rounded-lg p-3"
          />

          <button
            onClick={addWord}
            className="bg-blue-600 text-white px-5 rounded-lg"
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </div>

        {message && (
          <p className="text-center text-green-600 mb-6">
            {message}
          </p>
        )}

        <div className="flex items-center gap-3 mb-8">
          <input
            type="checkbox"
            checked={devMode}
            onChange={() => setDevMode(!devMode)}
          />

          <label>
            Dev Mode (1 min / 3 min reviews)
          </label>
        </div>

        <div className="border rounded-xl p-6 mb-10">

          <h2 className="text-2xl font-bold mb-4">
            Review Mode
          </h2>

          <p className="mb-4">
            Words Due: {reviewWords.length}
          </p>

          {!currentWord ? (
            <p>No words due for review</p>
          ) : (
            <div>

              <h3 className="text-3xl font-bold mb-6">
                {currentWord.word}
              </h3>

              {!showAnswer ? (
                <button
                  onClick={() => setShowAnswer(true)}
                  className="bg-black text-white px-5 py-2 rounded-lg"
                >
                  Reveal
                </button>
              ) : (
                <div>

                  <p className="mb-3">
                    <strong>Definition:</strong>{" "}
                    {currentWord.definition}
                  </p>

                  <p className="mb-6">
                    <strong>Example:</strong>{" "}
                    {currentWord.example}
                  </p>

                  <div className="flex gap-3">

                    <button
                      onClick={() => handleReview("correct")}
                      className="bg-green-600 text-white px-5 py-2 rounded-lg"
                    >
                      Got it right
                    </button>

                    <button
                      onClick={() => handleReview("wrong")}
                      className="bg-red-600 text-white px-5 py-2 rounded-lg"
                    >
                      Needs work
                    </button>

                  </div>

                </div>
              )}

            </div>
          )}
        </div>

        <div>

          <h2 className="text-2xl font-bold mb-4">
            Saved Words
          </h2>

          {words.length === 0 ? (
            <p>No words added yet</p>
          ) : (
            <div className="space-y-4">

              {words.map((item) => (
                <div
                  key={item._id}
                  className="border rounded-lg p-4"
                >

                  <h3 className="text-xl font-bold">
                    {item.word}
                  </h3>

                  <p className="mt-2">
                    <strong>Definition:</strong>{" "}
                    {item.definition}
                  </p>

                  <p className="mt-2 text-gray-600">
                    <strong>Example:</strong>{" "}
                    {item.example}
                  </p>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
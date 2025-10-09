import React, { useState } from "react";
import { generateTitle } from "./lib/ai";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [titles, setTitles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function handleGenerate() {
    setIsLoading(true);
    const data = await generateTitle(prompt);
    setTitles(data.titles || []);
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <h1 className="text-2xl font-bold mb-4 text-center">🎓 Capstone Title Generator</h1>

        <input
          type="text"
          placeholder="Enter your topic"
          className="w-full p-3 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button
  onClick={handleGenerate}
  className="bg-pink-500 text-white px-4 py-2 rounded w-full
             disabled:opacity-50
             hover:bg-pink-600 hover:scale-105 transition transform duration-200 ease-in-out"
  disabled={isLoading || !prompt}
>
  {isLoading ? "Generating..." : "Generate Titles"}
</button>


        <div className="mt-6">
          {titles.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-2 text-center">Generated Titles:</h2>
              <div className="space-y-3">
                {titles.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 bg-pink-50 border border-pink-200 rounded"
                  >
                    {item.title}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isLoading && titles.length === 0 && (
            <p className="text-gray-200 mt-4 text-center">No titles yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

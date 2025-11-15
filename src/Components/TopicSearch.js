import { useState } from "react";

const Topics = [
    { id: 1, name: "Thermodynamics", category: "Physics" },
    { id: 2, name: "Organic Chemistry", category: "Chemistry" },
    { id: 3, name: "Calculus", category: "Mathematics" },
    { id: 4, name: "Electromagnetism", category: "Physics" },
    { id: 5, name: "Inorganic Chemistry", category: "Chemistry" },
];

function TopicSearch() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredTopics, setFilteredTopics] = useState(Topics);

    const handleSearch = (event) => {
        const term = event.target.value;
        setSearchTerm(term);
        const filtered = Topics.filter(topic =>
            topic.name.toLowerCase().includes(term.toLowerCase())
        );
        setFilteredTopics(filtered);
    };
    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-lg">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Topic Search
      </h1>
      
      {/* Search Input */}
      <input
        type="text"
        id="search"
        placeholder="Search topics..."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
      />

      {/* Results Section */}
      <div className="mt-6 min-h-[200px]">
        {filteredTopics.length > 0 ? (
          <ul className="space-y-3">
            {filteredTopics.map(topic => (
              <li 
                key={topic.id}
                className="p-4 bg-gray-50 rounded-lg shadow-sm flex justify-between items-center transition-transform hover:scale-[1.02]"
              >
                <span className="text-lg text-gray-700">{topic.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 pt-10">
            No topics found
          </p>
        )}
      </div>
    </div>
  );
}

export default TopicSearch;
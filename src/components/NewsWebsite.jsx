import React, { useState, useEffect } from "react";
import { Star, Clock, User, ArrowLeft, Send, Heart } from "lucide-react";
import HeroSection from "./HeroSection";
import Header from "./Header";

const NewsWebsite = () => {
  const [selectedNews, setSelectedNews] = useState(null);
  const [filter, setFilter] = useState("all");
  const [reviews, setReviews] = useState({});
  const [newReview, setNewReview] = useState({
    name: "",
    comment: "",
    rating: 5,
  });

  // Sample news data
  const newsData = [
    {
      id: 1,
      title: "Revolutionary AI Technology Transforms Healthcare",
      description:
        "Groundbreaking artificial intelligence system shows promising results in early disease detection and treatment planning.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop",
      category: "technology",
      date: "2025-08-19",
      isLatest: true,
      fullContent:
        "A revolutionary artificial intelligence system has been developed that can detect diseases in their earliest stages with unprecedented accuracy. The system, developed by a team of researchers at leading medical institutions, uses advanced machine learning algorithms to analyze medical imaging data and identify potential health issues before they become symptomatic. Initial trials have shown a 95% accuracy rate in detecting early-stage cancers, cardiovascular diseases, and neurological conditions. This breakthrough could transform healthcare by enabling preventive treatment and significantly improving patient outcomes. The technology is expected to be rolled out to hospitals worldwide within the next two years, potentially saving millions of lives through early intervention.",
    },
    {
      id: 2,
      title: "Climate Change Summit Reaches Historic Agreement",
      description:
        "World leaders unite to commit to ambitious carbon reduction targets in landmark environmental accord.",
      image:
        "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=400&h=250&fit=crop",
      category: "environment",
      date: "2025-08-18",
      isLatest: true,
      fullContent:
        "In a historic moment for environmental protection, world leaders have reached an unprecedented agreement at the Global Climate Summit. The accord commits 195 countries to reduce carbon emissions by 70% within the next decade, with developed nations pledging $500 billion in climate funding for developing countries. The agreement includes binding targets for renewable energy adoption, with a commitment to phase out fossil fuels by 2040. Environmental scientists are calling it the most significant climate action in history, though activists argue more aggressive measures are still needed. The implementation will begin immediately, with quarterly progress reviews to ensure accountability.",
    },
    {
      id: 3,
      title: "Space Exploration Milestone: Mars Colony Planning",
      description:
        "International space agencies announce detailed plans for the first permanent human settlement on Mars.",
      image:
        "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=250&fit=crop",
      category: "science",
      date: "2025-08-17",
      isLatest: false,
      fullContent:
        "A consortium of international space agencies has unveiled comprehensive plans for establishing the first permanent human colony on Mars by 2035. The ambitious project, dubbed 'Mars Home,' will begin with robotic missions to establish infrastructure, followed by crews of 50 astronauts who will build sustainable habitats using local resources. The colony will feature advanced life support systems, underground facilities for radiation protection, and agricultural modules for food production. The $2 trillion project represents humanity's greatest leap toward becoming a multi-planetary species. Selection of the first Mars colonists will begin next year, with training programs lasting five years.",
    },
    {
      id: 4,
      title: "Economic Markets Show Strong Recovery Signals",
      description:
        "Global financial indicators point to robust economic growth following recent policy changes.",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop",
      category: "business",
      date: "2025-08-16",
      isLatest: false,
      fullContent:
        "Financial markets worldwide are showing strong signs of recovery as new economic policies begin to take effect. The Global Economic Index has risen by 15% this quarter, with unemployment rates dropping to historic lows in major economies. Analysts attribute the positive trends to increased infrastructure spending, tax reforms, and innovative trade agreements. Technology and renewable energy sectors are leading the growth, with many companies reporting record profits. However, economists warn that careful monitoring is needed to ensure sustainable growth and prevent overheating of certain market segments.",
    },
    {
      id: 5,
      title: "Breakthrough in Quantum Computing Achieved",
      description:
        "Scientists successfully demonstrate practical quantum computer capable of solving complex problems.",
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
      category: "technology",
      date: "2025-08-15",
      isLatest: false,
      fullContent:
        "Researchers have achieved a major breakthrough in quantum computing, successfully demonstrating a practical quantum computer that can solve complex real-world problems. The new system, featuring 1000 stable qubits, has successfully factored large numbers, optimized logistics networks, and simulated molecular interactions for drug discovery. This advancement brings quantum computing closer to mainstream applications in cryptography, artificial intelligence, and scientific research. The technology could revolutionize fields ranging from cybersecurity to pharmaceutical development, though widespread commercial availability is still several years away.",
    },
    {
      id: 6,
      title: "Ocean Conservation Project Shows Remarkable Results",
      description:
        "Large-scale marine protection initiative successfully restores damaged coral reef ecosystems.",
      image:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=250&fit=crop",
      category: "environment",
      date: "2025-08-14",
      isLatest: false,
      fullContent:
        "A groundbreaking ocean conservation project has achieved remarkable success in restoring damaged coral reef ecosystems across the Pacific. The five-year initiative has resulted in a 300% increase in coral coverage and a 250% increase in marine biodiversity in protected areas. Using innovative coral farming techniques and strict fishing regulations, the project has become a model for marine conservation worldwide. Local communities have also benefited through sustainable fishing practices and eco-tourism, creating a successful balance between conservation and economic development.",
    },
  ];

  const filteredNews =
    filter === "all"
      ? newsData
      : filter === "latest"
      ? newsData.filter((news) => news.isLatest)
      : newsData.filter((news) => !news.isLatest);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleReviewSubmit = (newsId) => {
    if (newReview.name.trim() && newReview.comment.trim()) {
      const reviewWithId = {
        ...newReview,
        id: Date.now(),
        date: new Date().toLocaleDateString(),
      };

      setReviews((prev) => ({
        ...prev,
        [newsId]: [...(prev[newsId] || []), reviewWithId],
      }));

      setNewReview({ name: "", comment: "", rating: 5 });
    }
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
            onClick={() =>
              interactive && onRatingChange && onRatingChange(star)
            }
          />
        ))}
      </div>
    );
  };

  if (selectedNews) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <button
            onClick={() => setSelectedNews(null)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to News</span>
          </button>

          <article className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in">
            <div className="relative h-96">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h1 className="text-4xl font-bold mb-2">
                  {selectedNews.title}
                </h1>
                <div className="flex items-center space-x-4 text-white/80">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(selectedNews.date)}</span>
                  </div>
                  <span className="px-3 py-1 bg-blue-600 rounded-full text-sm capitalize">
                    {selectedNews.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="prose max-w-none text-gray-700 text-lg leading-relaxed mb-12">
                {selectedNews.fullContent}
              </div>

              {/* Reviews Section */}
              <div className="border-t pt-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Heart className="w-6 h-6 text-red-500 mr-2" />
                  Reviews & Ratings
                </h3>

                {/* Add Review Form */}
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h4 className="text-lg font-semibold mb-4">
                    Share your thoughts
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your name"
                        value={newReview.name}
                        onChange={(e) =>
                          setNewReview((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rating:
                      </label>
                      {renderStars(newReview.rating, true, (rating) =>
                        setNewReview((prev) => ({ ...prev, rating }))
                      )}
                    </div>
                    <div>
                      <textarea
                        placeholder="Write your review..."
                        value={newReview.comment}
                        onChange={(e) =>
                          setNewReview((prev) => ({
                            ...prev,
                            comment: e.target.value,
                          }))
                        }
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                    <button
                      onClick={() => handleReviewSubmit(selectedNews.id)}
                      className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Review</span>
                    </button>
                  </div>
                </div>

                {/* Display Reviews */}
                <div className="space-y-6">
                  {(reviews[selectedNews.id] || []).map((review) => (
                    <div
                      key={review.id}
                      className="bg-white border rounded-xl p-6 shadow-sm"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              {review.name}
                            </h5>
                            <p className="text-sm text-gray-500">
                              {review.date}
                            </p>
                          </div>
                        </div>
                        {renderStars(review.rating)}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}

                  {(!reviews[selectedNews.id] ||
                    reviews[selectedNews.id].length === 0) && (
                    <div className="text-center py-8 text-gray-500">
                      <Heart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>
                        No reviews yet. Be the first to share your thoughts!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}

      <Header filter={filter} setFilter={setFilter} />

      <HeroSection />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news, index) => (
            <article
              key={news.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedNews(news)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  {news.isLatest && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
                      Latest
                    </span>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-black/60 text-white px-3 py-1 rounded-full text-xs capitalize backdrop-blur-sm">
                    {news.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Clock className="w-4 h-4 mr-1" />
                  {formatDate(news.date)}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                  {news.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {news.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-semibold text-sm group-hover:underline">
                    Read More
                  </span>
                  <div className="flex items-center space-x-1">
                    {(reviews[news.id] || []).length > 0 && (
                      <>
                        {renderStars(
                          Math.round(
                            reviews[news.id].reduce(
                              (sum, review) => sum + review.rating,
                              0
                            ) / reviews[news.id].length
                          )
                        )}
                        <span className="text-sm text-gray-500 ml-2">
                          ({reviews[news.id].length})
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📰</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No news found
            </h3>
            <p className="text-gray-600">Try selecting a different filter</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">NewsHub</h3>
            <p className="text-gray-400 mb-6">
              Your trusted source for breaking news and stories
            </p>
            <div className="flex justify-center space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default NewsWebsite;

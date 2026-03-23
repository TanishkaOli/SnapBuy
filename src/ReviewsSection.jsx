import React, { useState } from 'react';
import { HiStar } from 'react-icons/hi';

function ReviewsSection({ reviews = [], rating = 0, reviewCount = 0 }) {
  const [writeReview, setWriteReview] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    title: '',
    text: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would submit to backend
    setWriteReview(false);
    setFormData({ name: '', rating: 5, title: '', text: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="mt-12 border-t pt-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">⭐ Customer Reviews</h2>

      {/* Rating Summary */}
      <div className="bg-orange-50 rounded-lg p-6 mb-8">
        <div className="flex items-start gap-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-orange-600">{rating.toFixed(1)}</div>
            <div className="flex gap-1 justify-center mt-2">
              {[...Array(5)].map((_, i) => (
                <HiStar
                  key={i}
                  className={`text-lg ${i < Math.round(rating) ? 'text-orange-500' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <p className="text-gray-600 text-sm mt-2">{reviewCount} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className="flex-1 space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-12">{stars} ⭐</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-orange-500 h-2 rounded-full"
                    style={{ width: `${Math.random() * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-8 text-right">{Math.floor(Math.random() * 100)}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => setWriteReview(!writeReview)}
          className="mt-6 px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-medium"
        >
          ✍️ Write a Review
        </button>
      </div>

      {/* Write Review Form */}
      {writeReview && (
        <div className="bg-white rounded-lg border-2 border-orange-300 p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Share Your Experience</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                    className="p-2"
                  >
                    <HiStar
                      className={`text-3xl ${
                        star <= formData.rating ? 'text-orange-500' : 'text-gray-300'
                      } cursor-pointer transition`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Review Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Summarize your experience"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
              <textarea
                name="text"
                value={formData.text}
                onChange={handleChange}
                placeholder="Share your detailed experience (optional)"
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none"
              ></textarea>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-medium"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setWriteReview(false)}
                className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews && reviews.length > 0 ? (
          reviews.map((review, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-gray-900">{review.user}</h4>
                  <div className="flex gap-2 items-center">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <HiStar
                          key={i}
                          className={`text-sm ${
                            i < review.rating ? 'text-orange-500' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">✓ Verified Purchase</span>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{review.date}</span>
              </div>
              <p className="text-gray-800 font-medium mb-1">{review.text}</p>
              <div className="flex gap-4 mt-3 pt-3 border-t">
                <button className="text-sm text-gray-600 hover:text-orange-600 transition">👍 Helpful (0)</button>
                <button className="text-sm text-gray-600 hover:text-red-600 transition">👎 Not Helpful (0)</button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReviewsSection;

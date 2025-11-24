import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials as staticTestimonials } from '../data/testimonialData';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    if (!staticTestimonials.length) return;
    setCurrentIndex((prev) => (prev + 1) % staticTestimonials.length);
  };

  const prevTestimonial = () => {
    if (!staticTestimonials.length) return;
    setCurrentIndex((prev) => (prev - 1 + staticTestimonials.length) % staticTestimonials.length);
  };

  const currentTestimonial = staticTestimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">What Our Guests Say</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover why our guests keep coming back for more
          </p>
        </div>

        {staticTestimonials.length > 0 && (
          <>
            <div className="relative bg-white rounded-lg shadow-xl p-8 md:p-12">
              <div className="text-center">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-amber-500"
                />

                <div className="flex justify-center mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                <p className="text-gray-700 text-lg mb-6 italic leading-relaxed">
                  "{currentTestimonial.comment}"
                </p>

                <h4 className="text-xl font-bold text-gray-900">{currentTestimonial.name}</h4>
                <p className="text-gray-500">{new Date(currentTestimonial.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
              </div>

              <button
                onClick={prevTestimonial}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-amber-500 text-gray-900 p-3 rounded-full hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={nextTestimonial}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-amber-500 text-gray-900 p-3 rounded-full hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div className="flex justify-center mt-8 gap-2">
              {staticTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-8 bg-amber-500' : 'w-3 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Testimonials;

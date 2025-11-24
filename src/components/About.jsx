import { Award, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">About Us</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A story of passion, dedication, and culinary excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Head Chef"
              className="rounded-lg shadow-xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-amber-500 text-gray-900 p-6 rounded-lg shadow-xl">
              <p className="text-4xl font-bold">25+</p>
              <p className="font-semibold">Years Experience</p>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-serif text-gray-900 mb-4">Meet Our Head Chef</h3>
            <h4 className="text-xl text-amber-600 mb-4 font-semibold">Chef Alessandro Rossi</h4>
            <p className="text-gray-700 mb-4 leading-relaxed">
              With over 25 years of culinary expertise, Chef Alessandro brings his passion for
              authentic Mediterranean cuisine to every dish. Trained in the finest kitchens of
              Italy and France, he combines traditional techniques with modern innovation.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              His dedication to sourcing the finest ingredients and creating memorable dining
              experiences has earned Le Gourmet numerous accolades and a loyal following of
              food enthusiasts.
            </p>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Award className="h-6 w-6 text-amber-500" />
                <span className="text-gray-700 font-medium">Michelin Trained</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-6 w-6 text-amber-500" />
                <span className="text-gray-700 font-medium">Farm to Table</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To create unforgettable culinary experiences that celebrate the art of fine dining
              and bring people together through exceptional food.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be recognized as the premier destination for discerning diners seeking
              authentic flavors, impeccable service, and elegant ambiance.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow duration-300">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Values</h3>
            <p className="text-gray-600">
              Quality, authenticity, and hospitality are at the heart of everything we do.
              We treat every guest like family.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  UtensilsCrossed, 
  ChevronRight, 
  Heart,
  Navigation,
  Share2,
  Mail,
  Award,
  Calendar,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReservationModal from './components/ReservationModal';
import MenuShowcase from './components/MenuShowcase';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Reviews data
const reviews = [
  {
    name: "Ema Lelenco",
    role: "Local Guide",
    rating: 5,
    time: "4 months ago",
    text: "After eating Moroccan food for almost four days straight, I was really craving something different and I'm so glad I stumbled across this place! The flavors are incredibly authentic.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    name: "Anas Bouziane",
    role: "Local Guide",
    rating: 5,
    time: "2 months ago",
    text: "Delicious Thai food with authentic flavors and fresh ingredients. The dishes were well-prepared, the service was excellent, and the atmosphere was very pleasant. Highly recommended!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    name: "Jas",
    role: "Visitor from Singapore",
    rating: 5,
    time: "3 months ago",
    text: "Was craving Asian food after a week in Marrakech, and this was satisfying. We ordered Pad Thai, Wok Chicken, Tom Yam Goong, and Salmon Yakitori. Fast and friendly service, excellent experience!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

// Gallery images — real photos
type GalleryImage = { src: string; alt: string; tag: string };
const galleryImages: GalleryImage[] = [
  { src: "https://images.pexels.com/photos/6093557/pexels-photo-6093557.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Façade & enseigne lumineuse", tag: "Devanture" },
  { src: "https://images.pexels.com/photos/30206244/pexels-photo-30206244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", alt: "Bateau de sushis", tag: "Cuisine" },
  { src: "https://images.pexels.com/photos/31098364/pexels-photo-31098364.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", alt: "Banquettes fleuries", tag: "Salle" },
  { src: "https://images.pexels.com/photos/19615769/pexels-photo-19615769.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", alt: "Lustres scintillants", tag: "Ambiance" },
  { src: "https://images.pexels.com/photos/6876621/pexels-photo-6876621.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", alt: "Salle & mur décoratif", tag: "Salle" },
  { src: "https://images.pexels.com/photos/34148352/pexels-photo-34148352.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", alt: "Décor zen & bouddha", tag: "Ambiance" }
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveTab(id);
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isScrolled ? 'bg-rose-600' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <UtensilsCrossed className={`w-5 h-5 ${isScrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <span className={`font-bold text-xl ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              D-Delice
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'menu', label: 'Menu' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'about', label: 'About' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-colors relative ${
                  activeTab === item.id 
                    ? (isScrolled ? 'text-rose-600' : 'text-white') 
                    : (isScrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/80 hover:text-white')
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="navIndicator"
                    className={`absolute -bottom-1 left-0 right-0 h-0.5 ${isScrolled ? 'bg-rose-600' : 'bg-white'}`}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => setIsReservationOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                isScrolled 
                  ? 'bg-rose-600 text-white hover:bg-rose-700' 
                  : 'bg-white text-gray-900 hover:bg-white/90'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Réserver une table
            </motion.button>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-6 py-4 space-y-2">
                {['overview', 'menu', 'reviews', 'gallery', 'about'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left py-3 px-4 rounded-lg text-gray-700 hover:bg-gray-50 capitalize font-medium"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsReservationOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-rose-600 text-white font-semibold"
                >
                  <Calendar className="w-4 h-4" />
                  Réserver une table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="overview" className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6876621/pexels-photo-6876621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1920"
            alt="D-Delice Restaurant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="max-w-2xl"
          >
            <motion.div 
              variants={fadeInUp}
              className="flex items-center gap-2 mb-6"
            >
              <span className="px-4 py-1.5 bg-rose-500/90 backdrop-blur-sm text-white text-sm font-medium rounded-full">
                Women-Owned Business
              </span>
              <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Open Now
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              D-Delice
              <span className="block text-3xl md:text-4xl font-light mt-2 text-white/90">
                Thai & Asian Restaurant
              </span>
            </motion.h1>

            <motion.div 
              variants={fadeInUp}
              className="flex items-center gap-4 mb-8"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < 4 ? 'text-yellow-400 fill-yellow-400' : 'text-yellow-400 fill-yellow-400/80'}`} 
                  />
                ))}
              </div>
              <span className="text-white font-semibold">4.7</span>
              <span className="text-white/70">(1,323 reviews)</span>
              <span className="text-white/50">•</span>
              <span className="text-white/90 font-medium">MAD 50-250 per person</span>
            </motion.div>

            <motion.p 
              variants={fadeInUp}
              className="text-lg text-white/80 mb-10 max-w-xl leading-relaxed"
            >
              Experience authentic Thai cuisine in the heart of Marrakech. From traditional 
              Pad Thai to exquisite sushi, every dish tells a story of flavor and passion.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => setIsReservationOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-rose-600 text-white rounded-full font-semibold flex items-center gap-2 hover:bg-rose-700 transition-colors shadow-lg shadow-rose-600/30"
              >
                <Calendar className="w-5 h-5" />
                Réserver une table
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('menu')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold flex items-center gap-2 hover:bg-white/20 transition-colors border border-white/30"
              >
                <UtensilsCrossed className="w-5 h-5" />
                Voir le menu
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute bottom-8 left-6 right-6 md:left-auto md:right-8 md:w-80"
        >
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Location</h4>
                  <p className="text-sm text-gray-600">45 Rue Jbel Lakhdar, Marrakech 40030</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Hours</h4>
                  <p className="text-sm text-gray-600">Open • Closes 10:30 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Contact</h4>
                  <p className="text-sm text-gray-600">05 25 33 32 31</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: UtensilsCrossed, label: 'Dine-in', color: 'bg-rose-100 text-rose-600' },
              { icon: Navigation, label: 'Drive-through', color: 'bg-blue-100 text-blue-600' },
              { icon: Share2, label: 'No-contact delivery', color: 'bg-green-100 text-green-600' },
              { icon: Award, label: 'Women-owned', color: 'bg-amber-100 text-amber-600' }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-4`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <span className="font-medium text-gray-900">{feature.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <MenuShowcase />

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-rose-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">What Our Guests Say</h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-6 h-6 ${i < 4 ? 'text-yellow-400 fill-yellow-400' : 'text-yellow-400 fill-yellow-400/80'}`} 
                  />
                ))}
              </div>
              <span className="text-3xl font-bold text-gray-900">4.7</span>
              <span className="text-gray-500">out of 5</span>
            </div>
            <p className="text-gray-500 mt-2">Based on 1,323 reviews</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-stone-50 rounded-3xl p-8 relative"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-400 ml-2">{review.time}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">"{review.text}"</p>
                <div className="absolute top-6 right-6">
                  <Heart className="w-5 h-5 text-gray-300 hover:text-rose-500 hover:fill-rose-500 transition-colors cursor-pointer" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-stone-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-rose-400 font-semibold text-sm uppercase tracking-wider">Gallery</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Photo Gallery</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Take a visual journey through our restaurant and dishes
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[160px] md:auto-rows-[200px]">
            {galleryImages.map((image, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(image)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                  idx === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-2">
                  <span className="text-white font-semibold text-sm drop-shadow">{image.alt}</span>
                  <span className="shrink-0 text-[11px] font-medium bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded-full border border-white/20">{image.tag}</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-rose-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
                A Taste of Thailand in Marrakech
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  D-Delice Thai & Asian Restaurant brings the authentic flavors of Thailand to the heart of 
                  Marrakech. Founded by passionate food enthusiasts, our restaurant is a celebration of 
                  Southeast Asian cuisine.
                </p>
                <p>
                  Every dish is prepared with traditional recipes, imported spices, and the freshest 
                  ingredients. From our signature Pad Thai to our aromatic curries, we take pride in 
                  delivering an unforgettable dining experience.
                </p>
                <p>
                  Laissez-vous séduire par notre décor unique : plafond en fibres naturelles, lustres 
                  scintillants, banquettes fleuries vintage et un grand mur d'art — le cadre idéal pour un 
                  moment inoubliable.
                </p>
                <p>
                  As a women-owned business, we are committed to excellence, hospitality, and creating 
                  a warm atmosphere where every guest feels at home.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-8 mt-10">
                {[
                  { number: "10+", label: "Years Experience" },
                  { number: "50K+", label: "Happy Customers" },
                  { number: "4.7", label: "Average Rating" }
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-3xl font-bold text-rose-600">{stat.number}</div>
                    <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/19615769/pexels-photo-19615769.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
                  alt="Salle D-Delice"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-rose-600 text-white p-8 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold">10+</div>
                <div className="text-rose-100">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-rose-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-rose-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Authentic Thai Cuisine?
            </h2>
            <p className="text-xl text-rose-100 mb-10 max-w-2xl mx-auto">
              Reserve your table today and embark on a culinary journey through Thailand's finest flavors
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                onClick={() => setIsReservationOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-rose-600 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Réserver une table
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-rose-700 text-white rounded-full font-bold text-lg hover:bg-rose-800 transition-colors border border-rose-500"
              >
                Commander en ligne
              </motion.button>
            </div>

            {/* Détails inclus dans la réservation */}
            <div className="grid sm:grid-cols-4 gap-4 mt-12 text-left">
              {[
                { icon: Users, title: 'Nombre de convives', desc: 'De 1 à 12 personnes' },
                { icon: Calendar, title: 'Jour au choix', desc: '14 jours à l’avance' },
                { icon: Clock, title: 'Créneau horaire', desc: 'Déjeuner & dîner' },
                { icon: UtensilsCrossed, title: 'Espace & occasion', desc: 'Terrasse, salon privé…' },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5"
                >
                  <f.icon className="w-6 h-6 text-white mb-3" />
                  <div className="text-white font-semibold text-sm">{f.title}</div>
                  <div className="text-rose-100/80 text-xs mt-1">{f.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center">
                  <UtensilsCrossed className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">D-Delice</span>
              </div>
              <p className="text-gray-400 mb-6">
                Authentic Thai & Asian cuisine in the heart of Marrakech. Experience flavors that transport you to Southeast Asia.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Menu', 'About Us', 'Reservations', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">45 Rue Jbel Lakhdar, Marrakech 40030, Morocco</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-rose-500" />
                  <span className="text-gray-400">05 25 33 32 31</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-rose-500" />
                  <span className="text-gray-400">Open daily 11AM - 10:30PM</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-gray-400 mb-4">Subscribe for special offers and updates</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
                <button className="px-4 py-3 bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 D-Delice Thai & Asian Restaurant. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Bouton flottant mobile */}
      <motion.button
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        onClick={() => setIsReservationOpen(true)}
        className="md:hidden fixed bottom-5 left-5 right-5 z-40 flex items-center justify-center gap-2 py-4 rounded-full bg-rose-600 text-white font-bold shadow-2xl shadow-rose-900/40"
      >
        <Calendar className="w-5 h-5" />
        Réserver une table
      </motion.button>

      {/* Modal de réservation */}
      <ReservationModal
        open={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] rounded-2xl"
            />
            <div className="absolute bottom-6 left-0 right-0 text-center px-6 pointer-events-none">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white font-semibold text-sm border border-white/20">
                {selectedImage.alt}
                <span className="text-white/60 text-xs">·</span>
                <span className="text-white/80 text-xs">{selectedImage.tag}</span>
              </span>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

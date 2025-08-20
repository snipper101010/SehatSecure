import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Languages, 
  Star, 
  Calendar as CalendarIcon, 
  Clock, 
  ArrowRight, 
  Menu, 
  Shield, 
  CheckCircle, 
  Upload,
  User as UserIcon
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { format } from 'date-fns';

// Demo doctors data
 const demoDoctors = [
  {
    id: 1,
     name: 'Dr. Emily Chen, MD',
     specialty: 'Internal Medicine, Cardiology',
    rating: 4.8,
    reviews: 38,
     summary: 'Dr. Emily Chen is praised for professionalism, empathy, and clear explanations. Patients value her thorough approach and easy communication. Some note rare delays.',
     location: 'New York, NY, Manhattan Health Associates',
     phone: '(212) 555-7680',
    email: 'echen@gmail.com',
     languages: 'English (Native), Spanish (Fluent)',
    profileImage: 'https://placehold.co/200x200?text=EC',
     topVisitReasons: [
      { name: 'Hypertension Management', value: 35, color: '#10B981' },       { name: 'Preventive Care', value: 25, color: '#3B82F6' },
      { name: 'Heart Failure Monitoring', value: 22, color: '#EAB308' },
      { name: 'Chest Pain Evaluation', value: 18, color: '#EF4444' }
    ],
         professionalActivities: [      { name: 'Cardiac Research', value: 47, color: '#10B981' },
     { name: 'Patient Consults', value: 24, color: '#3B82F6' },
     { name: 'Teaching', value: 16, color: '#EAB308' },
      { name: 'Conferences', value: 10, color: '#EF4444' },
      { name: 'Admin', value: 3, color: '#A1A1AA' }
    ]
  },
  {
    id: 2,
    name: 'Dr. Michael Rodriguez, MD',
    specialty: 'Pediatrics, Allergy & Immunology',
    rating: 4.9,
    reviews: 45,
    summary: 'Dr. Rodriguez is loved for his gentle approach with children and detailed allergy management plans. Parents appreciate his availability and educational style.',
     location: 'Los Angeles, CA, Pacific Pediatric Center',
     phone: '(310) 555-1234',
     email: 'mrodriguez@gmail.com',
     languages: 'English (Native), Spanish (Native)',
     profileImage:'https://placehold.co/200x200?text=EC',
     topVisitReasons: [
       { name: 'Allergy Testing', value: 40, color: '#10B981' },
       { name: 'Routine Checkups', value: 30, color: '#3B82F6' },
       { name: 'Immunizations', value: 20, color: '#EAB308' },
       { name: 'Asthma Management', value: 10, color: '#EF4444' }
     ],
     professionalActivities: [
       { name: 'Pediatric Care', value: 50, color: '#10B981' },
       { name: 'Allergy Research', value: 20, color: '#3B82F6' },
       { name: 'Community Outreach', value: 15, color: '#EAB308' },
       { name: 'Teaching', value: 10, color: '#EF4444' },
       { name: 'Admin', value: 5, color: '#A1A1AA' }
     ]
  },

  {
    id: 3,
    name: 'Dr. Sarah Johnson, MD',
    specialty: 'Orthopedics, Sports Medicine',
    rating: 4.7,
    reviews: 52,
    summary: 'Dr. Johnson excels in sports injury treatment and rehabilitation. Patients praise her motivational style and effective recovery plans. Some mention wait times during peak seasons.',
    location: 'Chicago, IL, Midwest Ortho Clinic',
    phone: '(312) 555-9876',
    email: 'sjohnson@gmail.com',
    languages: 'English (Native)',
    profileImage: null,
    topVisitReasons: [
      { name: 'Sports Injuries', value: 45, color: '#10B981' },
      { name: 'Joint Pain', value: 25, color: '#3B82F6' },
      { name: 'Rehabilitation', value: 20, color: '#EAB308' },
      { name: 'Arthritis Management', value: 10, color: '#EF4444' }
    ],
    professionalActivities: [
      { name: 'Surgery', value: 40, color: '#10B981' },
      { name: 'Sports Medicine', value: 30, color: '#3B82F6' },
      { name: 'Research', value: 15, color: '#EAB308' },
      { name: 'Teaching', value: 10, color: '#EF4444' },
      { name: 'Admin', value: 5, color: '#A1A1AA' }
    ]
  }
];

// Mock calendar data for June
const juneDates = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  available: Math.random() > 0.3 // Random availability for demo
}));

// Mock time slots
const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
];

const DoctorPortal: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(demoDoctors[0]);
  const [profileImage, setProfileImage] = useState(selectedDoctor.profileImage);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [newRating, setNewRating] = useState(5);
  const [newReview, setNewReview] = useState('');
  const [reviews, setReviews] = useState<{ rating: number; text: string; date: Date }[]>([]);
  const [ratings, setRatings] = useState<number[]>(Array.from({length: selectedDoctor.reviews}, () => Math.floor(Math.random() * 2) + 4)); // Mock initial ratings 4-5
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);

  const averageRating = (ratings.reduce((sum, r) => sum + r, 0) / ratings.length) || 0;

//   const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setProfileImage(reader.result as string);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    const formData = new FormData();
    formData.append('image', file);
    try {
      const response = await fetch('http://localhost:5000/api/upload-image', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.url) {
        setProfileImage(data.url); // Update with the backend URL
        // Optionally update the selectedDoctor profileImage for persistence in state
        setSelectedDoctor(prev => ({ ...prev, profileImage: data.url }));
      }
    } catch (error) {
      console.error('Upload failed:', error);
    }
  }
};

  const handleBookAppointment = () => {
    if (selectedDate && selectedTime) {
      setNotificationMessage(`Your appointment with ${selectedDoctor.name} on June ${selectedDate} at ${selectedTime} is booked!`);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
      // Reset selections
      setSelectedDate(null);
      setSelectedTime(null);
    }
  };

  const handleSubmitReview = () => {
    if (newReview.trim()) {
      setRatings(prev => [...prev, newRating]);
      setReviews(prev => [...prev, { rating: newRating, text: newReview, date: new Date() }]);
      setNewReview('');
      setNewRating(5);
    }
  };

  const switchDoctor = (id: number) => {
    const doctor = demoDoctors.find(d => d.id === id);
    if (doctor) {
      setSelectedDoctor(doctor);
      setProfileImage(doctor.profileImage);
      setRatings(Array.from({length: doctor.reviews}, () => Math.floor(Math.random() * 2) + 4));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg shadow-xl border-b border-green-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-white p-2 rounded-xl">
                  <Heart className="h-8 w-8 text-green-500" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">SehatSecure</h1>
                <p className="text-xs text-gray-600">Digital Medical Passport</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/#home" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                Home
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link>
              <Link to="/#about" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                About
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link>
              {/* <Link to="/#features" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                Features
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link> */}
              <Link to="/#purpose" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                Purpose
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link>
              <Link to="/#steps" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                How It Works
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link>
              <Link to="/doctor-portal" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                Doctor Portal
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link>
              <Link to="/emergency" className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group">
                Emergency Page
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-green-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform" />
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 text-green-600 hover:text-green-700 font-medium transition-colors"
                >
                  Login
                </motion.button>
              </Link>
              <Link to="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
                >
                  Get Started
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsSideNavOpen(!isSideNavOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Doctor Selector */}
      <div className="max-w-7xl mx-auto px-4 py-4 mt-20">
        <div className="flex space-x-4 mb-6">
          {demoDoctors.map(doctor => (
            <motion.button
              key={doctor.id}
              onClick={() => switchDoctor(doctor.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl font-medium ${
                selectedDoctor.id === doctor.id 
                  ? 'bg-green-500 text-white' 
                  : 'bg-white text-green-600 border border-green-200 hover:bg-green-50'
              }`}
            >
              {doctor.name.split(',')[0]}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Doctor Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-effect p-6 rounded-2xl col-span-1"
          >
            <div className="relative w-48 h-48 mx-auto mb-4">
              <img src={profileImage} alt={selectedDoctor.name} className="rounded-full object-cover w-full h-full" />
              <label htmlFor="profile-upload" className="absolute bottom-0 right-0 p-2 bg-green-500 rounded-full cursor-pointer">
                <Upload className="h-5 w-5 text-white" />
                <input id="profile-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 text-center">{selectedDoctor.name}</h2>
            <p className="text-gray-600 text-center">{selectedDoctor.specialty}</p>
            <div className="flex justify-center mt-2">
              <Star className="h-5 w-5 text-yellow-400" />
              <span className="ml-1 font-semibold">{averageRating.toFixed(1)}</span>
              <span className="text-gray-500 ml-1">({ratings.length} reviews)</span>
            </div>
            <p className="text-gray-600 mt-4">{selectedDoctor.summary}</p>
            <div className="mt-6 space-y-2">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-green-500 mr-2" />
                <p>{selectedDoctor.location}</p>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-green-500 mr-2" />
                <p>{selectedDoctor.phone}</p>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-green-500 mr-2" />
                <p>{selectedDoctor.email}</p>
              </div>
              <div className="flex items-center">
                <Languages className="h-5 w-5 text-green-500 mr-2" />
                <p>{selectedDoctor.languages}</p>
              </div>
            </div>
          </motion.div>

          {/* Charts and Booking */}
          <div className="col-span-2 space-y-8">
            {/* Top Patient Visit Reasons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-4">Top Patient Visit Reasons</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={selectedDoctor.topVisitReasons}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {selectedDoctor.topVisitReasons.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {selectedDoctor.topVisitReasons.map((reason, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: reason.color }} />
                      <span>{reason.name} - {reason.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Professional Activities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-4">Professional Activities</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={selectedDoctor.professionalActivities} layout="vertical">
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" hide />
                  <Tooltip />
                  <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                    {selectedDoctor.professionalActivities.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {selectedDoctor.professionalActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{activity.name}</span>
                    <span>{activity.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Book Appointment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-4">Book an Appointment</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center">
                    <CalendarIcon className="h-5 w-5 mr-2 text-green-500" />
                    June
                  </h4>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-sm text-gray-500">{day}</div>
                    ))}
                    {juneDates.map(date => (
                      <button
                        key={date.day}
                        onClick={() => date.available && setSelectedDate(date.day)}
                        className={`p-1 rounded-full ${
                          selectedDate === date.day 
                            ? 'bg-green-500 text-white' 
                            : date.available 
                              ? 'bg-green-100 hover:bg-green-200' 
                              : 'text-gray-300 cursor-not-allowed'
                        }`}
                        disabled={!date.available}
                      >
                        {date.day}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-green-500" />
                    Time
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 rounded-xl border ${
                          selectedTime === time ? 'bg-green-500 text-white' : 'border-green-200 hover:bg-green-50'
                        } transition-colors`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleBookAppointment}
                    disabled={!selectedDate || !selectedTime}
                    className="mt-4 w-full p-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Reviews Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h3 className="text-xl font-bold mb-4">Reviews</h3>
              <div className="space-y-4 mb-6">
                {reviews.slice(-5).map((review, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={index}
                    className="p-4 bg-white/50 rounded-xl"
                  >
                    <div className="flex items-center mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-500">{format(review.date, 'MMM d, yyyy HH:mm')}</span>
                    </div>
                    <p className="text-gray-600">{review.text}</p>
                  </motion.div>
                ))}
                {reviews.length === 0 && <p className="text-gray-500 text-center">No reviews yet. Be the first to review!</p>}
              </div>

              {/* Add Review */}
              <h4 className="font-semibold mb-2">Add Your Review</h4>
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star
                    key={star}
                    className={`h-6 w-6 cursor-pointer ${star <= newRating ? 'text-yellow-400' : 'text-gray-300'}`}
                    onClick={() => setNewRating(star)}
                  />
                ))}
              </div>
              <textarea
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent mb-4"
                placeholder="Share your experience..."
                rows={4}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmitReview}
                className="w-full p-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Submit Review
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            transition={{ type: 'spring', damping: 15 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white rounded-3xl p-6 shadow-2xl max-w-sm w-full text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"
            >
              <CheckCircle className="h-8 w-8 text-green-500" />
            </motion.div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Appointment Booked!</h3>
            <p className="text-gray-600">{notificationMessage}</p>
            <div className="mt-4 h-1 bg-green-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: 0 }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full bg-green-500"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DoctorPortal;
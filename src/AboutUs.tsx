
const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">About CampusTix</h1>
        <p className="text-lg text-gray-600 mb-8">
          CampusTix is the ultimate platform for students to discover, buy, and manage tickets for events happening on and around campus. Our mission is to simplify event access while enhancing the student experience.
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 text-center">
        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To revolutionize campus events by providing a seamless and secure ticketing platform tailored for students and event organizers.
          </p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To be the go-to event ticketing solution for universities and student communities worldwide.
          </p>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto mt-12 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose CampusTix?</h2>
        <ul className="text-lg text-gray-600 space-y-4">
          <li>✔️ Easy ticket purchasing and management</li>
          <li>✔️ Secure and reliable transactions</li>
          <li>✔️ Exclusive student discounts</li>
          <li>✔️ Real-time event updates and notifications</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutUs;

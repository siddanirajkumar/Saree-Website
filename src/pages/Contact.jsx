import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in the required fields');
      return;
    }
    
    setIsSending(true);
    setTimeout(() => {
      toast.success('Your message has been received by our Couture Atelier.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSending(false);
    }, 1000);
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Banner */}
      <section className="bg-cardBg border-b border-borderLight py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">Bridal Salon Booking</span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-textMain tracking-wide uppercase">Contact Our Atelier</h1>
          <p className="text-sm text-textSec max-w-xl mx-auto">
            Book private styling consultations in our bridal salons, or trace coordinates for ongoing custom weaving orders.
          </p>
        </div>
      </section>

      {/* Grid details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* 1. Salon Details */}
          <div className="lg:col-span-1 space-y-8">
            <h3 className="font-serif-luxury text-2xl font-bold uppercase tracking-wider text-textMain">Salons & Atelier</h3>
            <div className="w-12 h-0.5 bg-primary"></div>

            <div className="space-y-6 text-sm text-textSec">
              <div className="flex items-start space-x-3.5">
                <MapPin className="text-primary mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h4 className="font-bold text-textMain uppercase tracking-wider text-xs mb-1">Mumbai Salon</h4>
                  <p>Colaba Chamber, Apollo Bandar, Mumbai, Maharashtra 400001</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <MapPin className="text-primary mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h4 className="font-bold text-textMain uppercase tracking-wider text-xs mb-1">Delhi Salon</h4>
                  <p>Mehrauli Lal Chowk, Near Qutub Minar, New Delhi 110030</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Mail className="text-primary mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h4 className="font-bold text-textMain uppercase tracking-wider text-xs mb-1">Styling Support</h4>
                  <p className="hover:text-primary transition-colors cursor-pointer">atelier@ggfashion.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Phone className="text-primary mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <h4 className="font-bold text-textMain uppercase tracking-wider text-xs mb-1">Telephone Line</h4>
                  <p>+91 22 8888 7777 (Mon-Sat 10:00 - 19:00 IST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Contact form details */}
          <div className="lg:col-span-2 bg-cardBg border border-borderLight rounded-3xl p-6 sm:p-10 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wide text-textMain flex items-center space-x-2">
                <Sparkles size={16} className="text-primary" />
                <span>Message Atelier Stylists</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ctName" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Name</label>
                  <input
                    type="text"
                    id="ctName"
                    required
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="ctEmail" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Email Address</label>
                  <input
                    type="email"
                    id="ctEmail"
                    required
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ctSubject" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Subject</label>
                <input
                  type="text"
                  id="ctSubject"
                  className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="ctMsg" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Details / Query</label>
                <textarea
                  id="ctMsg"
                  required
                  rows={5}
                  placeholder="Tell us about your wedding date, customization coordinates, or saree drapes questions..."
                  className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 btn-premium-hover shadow-lg"
              >
                <Send size={14} />
                <span>Send Couture Message</span>
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;

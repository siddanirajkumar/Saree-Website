import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Banner */}
      <section className="bg-cardBg border-b border-borderLight py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">Atelier Codes</span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-textMain tracking-wide uppercase">Privacy Policy</h1>
          <p className="text-sm text-textSec max-w-xl mx-auto">
            Review guidelines on how we safeguard client identities, sizing sheets, and digital billing transactions.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-4 py-20 text-left text-sm text-textSec leading-relaxed space-y-8">
        
        <div className="space-y-3">
          <h2 className="font-serif-luxury text-2xl font-bold text-textMain uppercase tracking-wide">1. Client Confidentiality</h2>
          <p>
            At GG Fashion, client identity and tailoring specifications are treated with absolute discretion. We do not sell or trade sizing specs, email logs, or purchase records. All details are kept in secure database instances.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-serif-luxury text-2xl font-bold text-textMain uppercase tracking-wide">2. Transaction Safeguards</h2>
          <p>
            Digital checkout transactions are routing through tokenized payment gateways (Visa, Stripe, Razorpay). GG Fashion servers never store your raw credit card number, CVC security digits, or banking pins.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-serif-luxury text-2xl font-bold text-textMain uppercase tracking-wide">3. Cookies and Analytics</h2>
          <p>
            We use light browser cookies to persist your checkout bags, wishlist choices, and active login sessions. Deactivating cookies may prevent you from placing order bookings.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-serif-luxury text-2xl font-bold text-textMain uppercase tracking-wide">4. Logistics Disclosures</h2>
          <p>
            To deliver your insured drapes, we disclose shipping coordinates, email notifications contact, and telephone logs to verified carrier networks (DHL, FedEx, BlueDart). These agents are legally bound to destroy coordinate logs after successful delivery signature verification.
          </p>
        </div>

      </section>

    </div>
  );
};

export default PrivacyPolicy;

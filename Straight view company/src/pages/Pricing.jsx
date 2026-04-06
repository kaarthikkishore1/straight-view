import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pricingPlans } from '../data/siteData';
import './Pricing.css';

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleBuyClick = (plan) => {
    setSelectedPlan(plan);
  };

  const closeModal = () => {
    setSelectedPlan(null);
  };

  return (
    <div className="pricing-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>Pricing Plans</motion.h1>
          <p className="section-subtitle">Choose the perfect plan to scale your freelancing business.</p>
        </div>
      </div>

      <div className="container">
        <div className="pricing-grid">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              className={`pricing-card glass-card ${plan.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02 }}
            >
              {plan.popular && <div className="popular-badge">⭐ Most Popular</div>}
              <h3 style={{ color: plan.color }}>{plan.name}</h3>
              <div className="pricing-amount">
                <span className="price">{"\u20B9"}{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              <ul className="pricing-features">
                {plan.features.map(f => (
                  <li key={f}>
                    <span className="check" style={{ color: plan.color }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={plan.popular ? 'btn-primary' : 'btn-outline'}
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => handleBuyClick(plan)}
              >
                Buy Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Payment QR Modal ── */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            className="pay-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="pay-modal glass-card"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="pay-modal-close" onClick={closeModal}>✕</button>

              <div className="pay-modal-header">
                <div className="pay-plan-badge" style={{ background: selectedPlan.color }}>
                  {selectedPlan.name}
                </div>
                <h2>Complete Your Purchase</h2>
                <p className="pay-plan-price">
                  <span className="pay-amount">{"\u20B9"}{selectedPlan.price}</span>
                  <span className="pay-period">{selectedPlan.period}</span>
                </p>
              </div>

              <div className="pay-qr-section">
                <p className="pay-scan-text">Scan the QR code to pay</p>
                <div className="pay-qr-wrap">
                  <img src="/qr code.jpeg" alt="Payment QR Code" className="pay-qr-img" />
                </div>
                <p className="pay-upi-id">UPI ID: <strong>kaarthikkishoreg@okhdfcbank</strong></p>
                <p className="pay-upi-text">Pay via Google Pay / PhonePe / Paytm / Any UPI App</p>
              </div>

              <div className="pay-instructions">
                <div className="pay-step">
                  <span className="pay-step-num">1</span>
                  <span>Open any UPI app and scan the QR code</span>
                </div>
                <div className="pay-step">
                  <span className="pay-step-num">2</span>
                  <span>Enter the amount: <strong>{"\u20B9"}{selectedPlan.price}</strong></span>
                </div>
                <div className="pay-step">
                  <span className="pay-step-num">3</span>
                  <span>Complete payment and take a screenshot</span>
                </div>
                <div className="pay-step">
                  <span className="pay-step-num">4</span>
                  <span>Send screenshot to <strong>straightview.freelance@gmail.com</strong></span>
                </div>
              </div>

              <div className="pay-footer">
                <p>After payment verification, your plan will be activated within 24 hours.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

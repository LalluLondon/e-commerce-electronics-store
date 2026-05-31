"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { Check, CreditCard, Wallet, Landmark, Loader2 } from "lucide-react";
import styles from "./checkout.module.css";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart, isLoading: isCartLoading } = useCartStore();
  
  const [activeStep, setActiveStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Step 1: Customer Info
  const [customerInfo, setCustomerInfo] = useState({ name: "", email: "", mobile: "" });
  
  // Step 2: Address
  const [address, setAddress] = useState({ house: "", street: "", city: "", state: "", pincode: "" });
  
  // Step 4: Payment Method
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: "", cardNumber: "", cardHolder: "", expiryMonth: "", expiryYear: "", cvv: "", bank: "", wallet: ""
  });
  useEffect(() => {
    // If cart is empty and not loading, redirect to home
    if (!isCartLoading && (!cart?.items || cart.items.length === 0)) {
      router.push("/");
    }
  }, [cart, isCartLoading, router]);

  const items = cart?.items || [];
  const subtotal = getCartTotal();
  const shipping = items.length > 0 ? (subtotal > 100000 ? 0 : 500) : 0;
  const grandTotal = subtotal + shipping;

  const handleNextStep = (step) => {
    setActiveStep(step + 1);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch("/api/checkout/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerInfo,
          address,
          paymentMethod,
          paymentDetails,
          cartId: cart.id
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        clearCart();
        router.push(`/payment/success/${data.order.id}`); // Redirect to success page
      } else {
        router.push(`/payment/failure?error=${encodeURIComponent(data.error || 'Payment processing failed')}`);
      }
    } catch (error) {
      router.push(`/payment/failure?error=Unexpected+error+occurred`);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!items.length) return null;

  return (
    <div className={styles.checkoutContainer}>
      <h1 className={styles.pageTitle}>Checkout</h1>
      
      <div className={styles.checkoutLayout}>
        
        {/* Left Column: Steps */}
        <div className={styles.stepsContainer}>
          
          {/* STEP 1 */}
          <div className={`${styles.stepCard} ${activeStep === 1 ? styles.stepActive : (activeStep > 1 ? styles.stepCompleted : "")}`}>
            <div className={styles.stepHeader} onClick={() => activeStep > 1 && setActiveStep(1)}>
              <div className={styles.stepNumber}>{activeStep > 1 ? <Check size={18} /> : 1}</div>
              <h3 className={styles.stepTitle}>Customer Information</h3>
            </div>
            
            {activeStep === 1 && (
              <div className={styles.stepContent}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>Full Name *</label>
                    <input type="text" required value={customerInfo.name} onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})} />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Mobile Number *</label>
                    <input type="tel" required value={customerInfo.mobile} onChange={e => setCustomerInfo({...customerInfo, mobile: e.target.value})} />
                  </div>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label>Email Address *</label>
                    <input type="email" required value={customerInfo.email} onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})} />
                  </div>
                </div>
                <button 
                  className={styles.continueBtn} 
                  onClick={() => {
                    if (customerInfo.name && customerInfo.mobile && customerInfo.email) {
                      handleNextStep(1);
                    } else {
                      alert("Please fill all required fields");
                    }
                  }}
                >
                  Continue to Delivery
                </button>
              </div>
            )}
          </div>

          {/* STEP 2 */}
          <div className={`${styles.stepCard} ${activeStep === 2 ? styles.stepActive : (activeStep > 2 ? styles.stepCompleted : "")}`}>
            <div className={styles.stepHeader} onClick={() => activeStep > 2 && setActiveStep(2)}>
              <div className={styles.stepNumber}>{activeStep > 2 ? <Check size={18} /> : 2}</div>
              <h3 className={styles.stepTitle}>Delivery Address</h3>
            </div>
            
            {activeStep === 2 && (
              <div className={styles.stepContent}>
                <div className={styles.formGrid}>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label>House No. / Building Name *</label>
                    <input type="text" required value={address.house} onChange={e => setAddress({...address, house: e.target.value})} />
                  </div>
                  <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                    <label>Street / Area *</label>
                    <input type="text" required value={address.street} onChange={e => setAddress({...address, street: e.target.value})} />
                  </div>
                  <div className={styles.formGroup}>
                    <label>City *</label>
                    <input type="text" required value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                  </div>
                  <div className={styles.formGroup}>
                    <label>State *</label>
                    <input type="text" required value={address.state} onChange={e => setAddress({...address, state: e.target.value})} />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Pincode *</label>
                    <input type="text" required value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
                  </div>
                </div>
                <button 
                  className={styles.continueBtn} 
                  onClick={() => {
                    if (address.house && address.street && address.city && address.state && address.pincode) {
                      handleNextStep(2);
                    } else {
                      alert("Please fill all required fields");
                    }
                  }}
                >
                  Continue to Payment
                </button>
              </div>
            )}
          </div>

          {/* STEP 3 */}
          <div className={`${styles.stepCard} ${activeStep === 3 ? styles.stepActive : ""}`}>
            <div className={styles.stepHeader}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>Payment Selection</h3>
            </div>
            
            {activeStep === 3 && (
              <div className={styles.stepContent}>
                <div className={styles.paymentMethods}>
                  {/* Credit Card */}
                  <label className={`${styles.paymentOption} ${paymentMethod === 'credit_card' ? styles.selected : ''}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'credit_card'} onChange={() => setPaymentMethod('credit_card')} />
                    <div className={styles.paymentLabel}><CreditCard size={20} /> Credit/Debit Card</div>
                  </label>
                  {paymentMethod === 'credit_card' && (
                    <div className={styles.paymentSubForm}>
                      <div className={styles.formGroup}>
                        <label>Card Holder Name</label>
                        <input type="text" placeholder="John Doe" value={paymentDetails.cardHolder} onChange={e => setPaymentDetails({...paymentDetails, cardHolder: e.target.value})} />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Card Number</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" maxLength="19" value={paymentDetails.cardNumber} onChange={e => setPaymentDetails({...paymentDetails, cardNumber: e.target.value.replace(/\W/gi, '').replace(/(.{4})/g, '$1 ').trim()})} />
                      </div>
                      <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                          <label>Expiry (MM/YY)</label>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <input type="text" placeholder="MM" maxLength="2" value={paymentDetails.expiryMonth} onChange={e => setPaymentDetails({...paymentDetails, expiryMonth: e.target.value})} style={{ width: '60px' }} />
                            <input type="text" placeholder="YY" maxLength="2" value={paymentDetails.expiryYear} onChange={e => setPaymentDetails({...paymentDetails, expiryYear: e.target.value})} style={{ width: '60px' }} />
                          </div>
                        </div>
                        <div className={styles.formGroup}>
                          <label>CVV</label>
                          <input type="password" placeholder="***" maxLength="4" value={paymentDetails.cvv} onChange={e => setPaymentDetails({...paymentDetails, cvv: e.target.value})} style={{ width: '80px' }} />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* UPI */}
                  <label className={`${styles.paymentOption} ${paymentMethod === 'upi' ? styles.selected : ''}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                    <div className={styles.paymentLabel}><Wallet size={20} /> UPI</div>
                  </label>
                  {paymentMethod === 'upi' && (
                    <div className={styles.paymentSubForm}>
                      <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '1rem' }}>Enter your UPI ID or scan the QR code to pay.</p>
                      <div className={styles.formGroup}>
                        <label>UPI ID</label>
                        <input type="text" placeholder="example@upi or mobile@paytm" value={paymentDetails.upiId} onChange={e => setPaymentDetails({...paymentDetails, upiId: e.target.value})} />
                      </div>
                      <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px', textAlign: 'center', marginTop: '1rem' }}>
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=demo@paytm&pn=TechBite&am=0" alt="UPI QR" style={{ width: '150px', height: '150px', margin: '0 auto' }} />
                        <p style={{ fontSize: '13px', color: '#64748b', marginTop: '0.5rem' }}>Scan with any UPI app</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Net Banking */}
                  <label className={`${styles.paymentOption} ${paymentMethod === 'net_banking' ? styles.selected : ''}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'net_banking'} onChange={() => setPaymentMethod('net_banking')} />
                    <div className={styles.paymentLabel}><Landmark size={20} /> Net Banking</div>
                  </label>
                  {paymentMethod === 'net_banking' && (
                    <div className={styles.paymentSubForm}>
                      <div className={styles.formGroup}>
                        <label>Select Bank</label>
                        <select className={styles.selectInput} value={paymentDetails.bank} onChange={e => setPaymentDetails({...paymentDetails, bank: e.target.value})}>
                          <option value="">-- Choose your Bank --</option>
                          <option value="sbi">State Bank of India (SBI)</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                          <option value="kotak">Kotak Mahindra Bank</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Wallet */}
                  <label className={`${styles.paymentOption} ${paymentMethod === 'wallet' ? styles.selected : ''}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} />
                    <div className={styles.paymentLabel}><Wallet size={20} /> Wallets</div>
                  </label>
                  {paymentMethod === 'wallet' && (
                    <div className={styles.paymentSubForm}>
                      <div className={styles.formGroup}>
                        <label>Select Wallet</label>
                        <select className={styles.selectInput} value={paymentDetails.wallet} onChange={e => setPaymentDetails({...paymentDetails, wallet: e.target.value})}>
                          <option value="">-- Choose your Wallet --</option>
                          <option value="paytm">Paytm</option>
                          <option value="amazon_pay">Amazon Pay</option>
                          <option value="phonepe">PhonePe Wallet</option>
                          <option value="mobikwik">MobiKwik</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className={styles.orderSummary}>
          <h3 style={{ margin: "0 0 1.5rem 0", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>Order Summary</h3>
          
          <div style={{ maxHeight: "300px", overflowY: "auto", marginBottom: "1.5rem" }}>
            {items.map(item => (
              <div key={item.id} className={styles.summaryItem}>
                <div className={styles.summaryImage}>
                  <img src={item.product.images[0]} alt={item.product.title} />
                </div>
                <div className={styles.summaryDetails}>
                  <div className={styles.summaryTitle}>{item.product.title}</div>
                  <div className={styles.summaryPriceQty}>
                    {item.quantity} x ₹{(item.product.salePrice || item.product.price).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
            </div>
            {cart.couponId && (
              <div className={styles.totalRow} style={{ color: "#10b981" }}>
                <span>Discount</span>
                <span>- Applied</span>
              </div>
            )}
            
            <div className={styles.grandTotal}>
              <span>Total to Pay</span>
              <span style={{ color: "#2563eb" }}>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button 
            className={styles.placeOrderBtn} 
            disabled={activeStep !== 3 || isProcessing}
            onClick={handlePlaceOrder}
          >
            {isProcessing ? (
              <><Loader2 className="animate-spin" size={20} /> Processing...</>
            ) : (
              "Place Order"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}

import { useState } from 'react';
import { MapPin, Send, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const { error: dbError } = await supabase
        .from('contact_messages')
        .insert([{ name: form.name, email: form.email, subject: form.subject, message: form.message }]);
      if (dbError) throw dbError;
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    background: '#FAF3EA',
    border: '1px solid rgba(201,137,58,0.2)',
    color: '#3A1A08',
  };

  return (
    <div className="min-h-screen" style={{ background: '#FAF6F0' }}>
      {/* Hero */}
      <div className="relative pt-32 pb-20 px-4 text-center overflow-hidden gallery-hero">
        <div className="relative z-10">
          <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase mb-4" style={{ color: '#C9893A' }}>Get in Touch</p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white mb-4">Contact <em>Us</em></h1>
          <p className="font-cormorant text-base" style={{ color: 'rgba(255,255,255,0.55)' }}>Home / Contact</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8" style={{ background: 'rgba(201,137,58,0.4)' }} />
                <span className="font-cinzel text-[10px] tracking-[0.4em] uppercase" style={{ color: '#C9893A' }}>Where We Are</span>
              </div>
              <h2 className="font-playfair text-3xl mb-4" style={{ color: '#3A1A08' }}>
                We'd love to <em>hear</em> from you
              </h2>
              <p className="font-cormorant text-xl leading-relaxed" style={{ color: '#7A5530' }}>
                Whether you have questions about our Ghungroo Hampers or simply want to connect — reach out to us anytime.
              </p>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(201,137,58,0.15)', boxShadow: '0 4px 24px rgba(120,70,20,0.07)' }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #6B1128 0%, #3A0A14 100%)', boxShadow: '0 8px 20px rgba(107,17,40,0.3)' }}>
                <MapPin size={18} style={{ color: '#D4AF37' }} />
              </div>
              <div>
                <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: '#C9893A' }}>Location</p>
                <p className="font-playfair text-lg font-medium" style={{ color: '#3A1A08' }}>Mananthavady</p>
                <p className="font-cormorant text-base" style={{ color: '#7A5530' }}>Wayanad, Kerala, India</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl text-center" style={{ background: 'linear-gradient(135deg, #6B1128 0%, #3A0A14 100%)', border: '1px solid rgba(201,137,58,0.25)' }}>
              <p className="font-cinzel text-[10px] tracking-[0.3em] uppercase mb-2" style={{ color: 'rgba(212,175,55,0.8)' }}>Angahara</p>
              <p className="font-playfair text-lg italic text-white leading-relaxed">"Tradition in Every Step.<br />Grace in Every Movement."</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8" style={{ border: '1px solid rgba(201,137,58,0.12)' }}>
              <div className="mb-8">
                <h3 className="font-playfair text-2xl mb-2" style={{ color: '#3A1A08' }}>Send a Message</h3>
                <div className="h-0.5 w-16 rounded-full" style={{ background: 'linear-gradient(90deg, #C9893A, transparent)' }} />
              </div>

              {sent ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: 'rgba(201,137,58,0.1)', border: '2px solid rgba(201,137,58,0.3)' }}>
                    <Send size={32} style={{ color: '#C9893A' }} />
                  </div>
                  <h3 className="font-playfair text-2xl mb-3" style={{ color: '#3A1A08' }}>Message Sent!</h3>
                  <p className="font-cormorant text-xl mb-6 leading-relaxed" style={{ color: '#7A5530' }}>
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                  <button onClick={() => setSent(false)} className="btn-warm px-8 py-3 rounded-xl font-cormorant text-base tracking-wide">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-cormorant text-sm tracking-wide mb-1.5" style={{ color: '#7A5530' }}>Full Name *</label>
                      <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl font-cormorant text-base placeholder-amber-300/50 focus:outline-none transition-all"
                        style={inputStyle} />
                    </div>
                    <div>
                      <label className="block font-cormorant text-sm tracking-wide mb-1.5" style={{ color: '#7A5530' }}>Email Address *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl font-cormorant text-base placeholder-amber-300/50 focus:outline-none transition-all"
                        style={inputStyle} />
                    </div>
                  </div>

                  <div>
                    <label className="block font-cormorant text-sm tracking-wide mb-1.5" style={{ color: '#7A5530' }}>Subject *</label>
                    <select name="subject" value={form.subject} onChange={handleChange} required
                      className="w-full px-4 py-3 rounded-xl font-cormorant text-base focus:outline-none transition-all appearance-none"
                      style={inputStyle}>
                      <option value="">Select a topic</option>
                      <option value="product">Product Inquiry</option>
                      <option value="order">Order Support</option>
                      <option value="wholesale">Wholesale / Bulk Order</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-cormorant text-sm tracking-wide mb-1.5" style={{ color: '#7A5530' }}>Your Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 rounded-xl font-cormorant text-base placeholder-amber-300/50 focus:outline-none transition-all resize-none"
                      style={inputStyle} />
                  </div>

                  {error && (
                    <p className="text-red-600 font-cormorant text-base px-3 py-2 rounded-lg" style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)' }}>
                      {error}
                    </p>
                  )}
                  <button type="submit" disabled={submitting}
                    className="w-full py-4 rounded-xl btn-warm font-cinzel text-[11px] tracking-[0.25em] flex items-center justify-center gap-3 disabled:opacity-70">
                    {submitting ? (<><Loader2 size={16} className="animate-spin" /> Sending...</>) : (<><Send size={16} /> SEND MESSAGE</>)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

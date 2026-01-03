import React from 'react';
import { motion } from 'motion/react';
import { 
  Gem, 
  ArrowRight,
  Shield,
  Truck,
  Award,
  Instagram,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ContactForm } from '../components/ContactForm';

export default function Contact() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground font-['Montserrat',sans-serif]">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-border/50"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <Gem className="w-7 h-7 text-primary" />
            <span className="font-['Bodoni_Moda',serif] text-2xl tracking-wide">Précieux</span>
          </button>
          
          <div className="hidden md:flex items-center gap-10 text-sm">
            <button onClick={() => navigate('/collection')} className="text-foreground hover:text-primary transition-colors tracking-wide">Collection</button>
            <button onClick={() => navigate('/about')} className="text-foreground hover:text-primary transition-colors tracking-wide">À Propos</button>
            <button onClick={() => navigate('/expertise')} className="text-foreground hover:text-primary transition-colors tracking-wide">Expertise</button>
            <button onClick={() => navigate('/contact')} className="text-foreground hover:text-primary transition-colors tracking-wide">Contact</button>
          </div>

          <Button size="sm" onClick={() => navigate('/contact')}>Consultation</Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-secondary via-background to-background">
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >
            <h1 className="font-['Bodoni_Moda',serif] text-6xl md:text-8xl tracking-tight leading-[0.95]">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block text-foreground"
              >
                Discutons de
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-primary via-primary to-foreground bg-clip-text text-transparent"
              >
                Votre Projet
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Contactez nos experts pour toute question sur nos pierres précieuses
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-secondary/30 to-white">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-primary/3 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {[
                {
                  icon: Shield,
                  title: 'Localisation',
                  content: 'Antananarivo, Madagascar',
                  details: 'Zone touristique premium'
                },
                {
                  icon: Truck,
                  title: 'Téléphone',
                  content: '+261 32 31 084 80',
                  details: 'Du lundi au samedi, 9h-18h'
                },
                {
                  icon: Award,
                  title: 'Email',
                  content: 'allstonemada@gmail.com',
                  details: 'Réponse en moins de 2h'
                }
              ].map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"
                    >
                      <info.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-['Cormorant_Garamond',serif] text-lg text-foreground mb-1">
                      {info.title}
                    </h4>
                    <p className="text-sm font-medium text-primary mb-1">{info.content}</p>
                    <p className="text-xs text-muted-foreground">{info.details}</p>
                  </div>
                </motion.div>
              ))}

              {/* Social Media */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="pt-8 border-t border-border/50"
              >
                <p className="text-sm text-muted-foreground mb-4 font-medium">Suivez-nous</p>
                <div className="flex gap-4">
                  {[
                    { icon: Instagram, href: '#' },
                    { icon: Facebook, href: '#' },
                    { icon: Twitter, href: '#' },
                    { icon: Linkedin, href: '#' }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ y: -4, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-11 h-11 rounded-lg bg-white border border-border hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all duration-300"
                    >
                      <social.icon className="w-5 h-5 text-muted-foreground hover:text-primary" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-3xl border border-border p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
                <ContactForm recipientEmail="maryratiary@gmail.com" />
              </div>
            </motion.div>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="mt-24 pt-20 border-t border-border/50"
          >
            <p className="text-center text-sm text-muted-foreground mb-10 tracking-wide">
              VOS DONNÉES SONT EN SÉCURITÉ
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12">
              {['SSL Encrypted', '100% Confidentiel', 'RGPD Compliant', 'Support 24/7'].map((badge, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 flex items-center justify-center">
                    <Shield className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground text-center tracking-wide">{badge}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

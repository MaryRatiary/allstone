import React from 'react';
import { motion } from 'motion/react';
import { 
  Gem, 
  ArrowRight,
  Award,
  Sparkles,
  Shield,
  Truck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { FeatureCard } from '../components/FeatureCard';

export default function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Award,
      title: 'Certifié Authentique',
      description: 'Chaque pierre est certifiée par des gemmologues reconnus internationalement'
    },
    {
      icon: Sparkles,
      title: 'Rareté Garantie',
      description: 'Sélection rigoureuse des pierres les plus rares et exceptionnelles'
    },
    {
      icon: Shield,
      title: 'Traçabilité Éthique',
      description: 'Origine transparente et respect des normes éthiques les plus strictes'
    },
    {
      icon: Truck,
      title: 'Livraison Sécurisée',
      description: 'Transport assuré et sécurisé dans le monde entier'
    }
  ];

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
                À Propos
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-primary via-primary to-foreground bg-clip-text text-transparent"
              >
                de Précieux
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Plus de 30 ans d'excellence en pierres précieuses
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-5"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Notre Histoire</span>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-7xl tracking-tight">
              L'Art de la Perfection
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Depuis plus de 30 ans, nous sélectionnons les pierres précieuses les plus 
              exceptionnelles de Madagascar. Chaque gemme est choisie pour sa rareté, sa pureté 
              et son éclat inégalé. Notre engagement envers l'excellence et la transparence 
              fait de nous le partenaire de confiance des collectionneurs et investisseurs 
              du monde entier.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="primary" size="lg" onClick={() => navigate('/contact')}>
              Nous Contacter
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

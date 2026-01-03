import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Gem, 
  Shield, 
  Award, 
  Truck, 
  Sparkles, 
  Star,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import { Button } from './components/Button';
import { GemCard } from './components/GemCard';
import { TestimonialCard } from './components/TestimonialCard';
import { FeatureCard } from './components/FeatureCard';
import { ContactForm } from './components/ContactForm';

export default function App() {
  const navigate = useNavigate();

  // Gemstone collection data
  const gemstones = [
    {
      name: 'Diamant Éternel',
      rarity: 'Exceptionnel',
      price: '24 500 €',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbHV4dXJ5JTIwamV3ZWxyeXxlbnwxfHx8fDE3NjczNzE1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Saphir Céleste',
      rarity: 'Rare',
      price: '18 900 €',
      image: 'https://images.unsplash.com/photo-1613843351058-1dd06fda7c02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXBwaGlyZSUyMGdlbXN0b25lJTIwYmx1ZXxlbnwxfHx8fDE3NjczNzE1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Émeraude Royale',
      rarity: 'Précieux',
      price: '21 300 €',
      image: 'https://images.unsplash.com/photo-1605821628253-8120cd950c03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyYWxkJTIwZ3JlZW4lMjBnZW1zdG9uZXxlbnwxfHx8fDE3NjczNzE1NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Rubis Passion',
      rarity: 'Exceptionnel',
      price: '26 800 €',
      image: 'https://images.unsplash.com/photo-1709252790050-dce1ad9401c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWJ5JTIwcmVkJTIwZ2Vtc3RvbmV8ZW58MXx8fHwxNzY3MjUzMzg3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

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

  const testimonials = [
    {
      name: 'Sophie Mercier',
      role: 'Collectionneuse',
      content: 'Une expérience d\'achat exceptionnelle. La qualité des pierres dépasse toutes mes attentes, et le service client est irréprochable.',
      rating: 5
    },
    {
      name: 'Alexandre Dubois',
      role: 'Investisseur',
      content: 'La transparence et l\'expertise sont remarquables. Je recommande vivement pour tout investissement en pierres précieuses.',
      rating: 5
    },
    {
      name: 'Marie Laurent',
      role: 'Designer Joaillerie',
      content: 'Des pierres d\'une beauté rare avec une certification impeccable. Mon fournisseur de confiance depuis 3 ans.',
      rating: 5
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
          <div className="flex items-center gap-3">
            <Gem className="w-7 h-7 text-primary" />
            <span className="font-['Bodoni_Moda',serif] text-2xl tracking-wide">Précieux</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-sm">
            <a href="#collection" className="text-foreground hover:text-primary transition-colors tracking-wide">Collection</a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors tracking-wide">À Propos</a>
            <a href="#expertise" className="text-foreground hover:text-primary transition-colors tracking-wide">Expertise</a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors tracking-wide">Contact</a>
          </div>

          <Button size="sm" onClick={() => navigate('/contact')}>Consultation</Button>
        </div>
      </motion.nav>

      {/* Hero Section - Modern & Clean */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/acceuil.jpg)',
          }}
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Subtle gradient background on top */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-background/30" />
        
        {/* Animated particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >
            {/* Subtitle badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <div className="px-5 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm">
                <span className="text-xs text-white tracking-[0.25em] uppercase">Madagascar's Finest Gems</span>
              </div>
            </motion.div>

            <div className="space-y-6">
              <h1 className="font-['Bodoni_Moda',serif] text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[0.95]">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="block text-white"
                >
                  All Stones of
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="block bg-gradient-to-r from-yellow-300 via-yellow-200 to-white bg-clip-text pb-[30px] text-transparent"
                >
                  Madagascar
                </motion.span>
              </h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
              >
                Découvrez une collection exceptionnelle de pierres précieuses rares,
                <br className="hidden md:block" />
                certifiées et d'origine éthique
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center py-9"
            >
              <Button variant="primary" size="lg" onClick={() => navigate('/collection')}>
                Explorer la Collection
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/about')}>
                Notre Histoire
              </Button>
            </motion.div>

            {/* Stats */}
         
          </motion.div>

          {/* Scroll indicator */}
         
        </div>
      </section>

      {/* About Section - Clean layout */}
      <section id="about" className="py-32 px-6 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-5"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Notre Excellence</span>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-7xl tracking-tight">
              L'Art de la Perfection
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Depuis plus de 30 ans, nous sélectionnons les pierres précieuses les plus 
              exceptionnelles de Madagascar. Chaque gemme est choisie pour sa rareté, sa pureté 
              et son éclat inégalé.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </div>
      </section>

      {/* Collection Section - Grid layout */}
      <section id="collection" className="py-32 px-6 relative bg-gradient-to-b from-background to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-5"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Collection Exclusive</span>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-7xl tracking-tight">
              Pierres d'Exception
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              Explorez notre sélection de pierres précieuses rares et certifiées
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {gemstones.map((gem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GemCard {...gem} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="outline" size="lg" onClick={() => navigate('/all-collections')}>
              Voir Toute la Collection
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Showcase Section - Image + Text */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden border border-border shadow-[0_20px_60px_rgba(201,169,97,0.15)]">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbHV4dXJ5JTIwamV3ZWxyeXxlbnwxfHx8fDE3NjczNzE1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Luxury gemstone"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl"
              >
                <div className="text-center">
                  <div className="text-4xl font-['Bodoni_Moda',serif]">100%</div>
                  <div className="text-xs tracking-widest mt-1">CERTIFIÉES</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="text-primary text-xs tracking-[0.3em] uppercase">Pourquoi Nous Choisir</span>
                <h2 className="font-['Bodoni_Moda',serif] text-4xl md:text-6xl tracking-tight">
                  Excellence
                  <br />
                  & Confiance
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'Qualité Suprême',
                    description: 'Chaque pierre est analysée par nos experts gemmologues pour garantir son authenticité et sa qualité exceptionnelle.'
                  },
                  {
                    title: 'Traçabilité Complète',
                    description: 'De la mine au coffret, nous assurons une traçabilité totale et transparente de chaque pierre précieuse.'
                  },
                  {
                    title: 'Service Premium',
                    description: 'Un accompagnement personnalisé par nos conseillers spécialisés disponibles 7j/7.'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 pb-6 border-b border-border/50 last:border-0"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-['Cormorant_Garamond',serif] text-xl text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button variant="primary" size="lg">
                En Savoir Plus
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-5"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Témoignages</span>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-7xl tracking-tight">
              Ils Nous Font Confiance
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-12"
          >
            {['Certifié GIA', 'IGI Certified', 'Paiement Sécurisé', 'Livraison Assurée'].map((badge, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-white border border-border flex items-center justify-center shadow-sm">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground tracking-wide">{badge}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Expertise Section - Interactive cards with animations */}
      <section id="expertise" className="py-32 px-6 relative bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-5"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Notre Savoir-Faire</span>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-7xl tracking-tight">
              Expertise & Certifications
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Nos gemmologues certifiés mettent à votre service des décennies d'expérience 
              pour évaluer et authentifier chaque pierre précieuse
            </p>
          </motion.div>

          {/* Expertise Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: Award,
                title: 'Certification GIA',
                description: 'Certification internationale reconnue des pierres précieuses avec analyse complète des 4C',
                features: ['Pureté', 'Couleur', 'Caratage', 'Taille']
              },
              {
                icon: Shield,
                title: 'Authentification',
                description: 'Analyse microscopique et spectroscopique pour garantir l\'authenticité de chaque gemme',
                features: ['Microscopie', 'Spectroscopie', 'Test Densité', 'Analyse Thermique']
              },
              {
                icon: Sparkles,
                title: 'Évaluation Experte',
                description: 'Expertise personnalisée par nos gemmologues avec plus de 20 ans d\'expérience',
                features: ['Consultation', 'Rapport Détaillé', 'Recommandations', 'Support 24/7']
              },
              {
                icon: Award,
                title: 'Provenance Vérifiée',
                description: 'Traçabilité complète de l\'origine et documentation exhaustive pour chaque pierre',
                features: ['Traçabilité', 'Documentation', 'Historique', 'Certificat']
              },
              {
                icon: Truck,
                title: 'Sécurisation',
                description: 'Transport blindé et assurance complète pour la protection de vos acquisitions',
                features: ['Transport Blindé', 'Assurance 100%', 'Suivi GPS', 'Coffrage Premium']
              },
              {
                icon: Star,
                title: 'Conservation',
                description: 'Conseils d\'entretien et solutions de conservation pour préserver l\'éclat de vos pierres',
                features: ['Guide d\'Entretien', 'Nettoyage Pro', 'Stockage Sécurisé', 'Assurance']
              }
            ].map((expertise, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="h-full p-8 rounded-2xl border border-border bg-white hover:border-primary/50 transition-all duration-500 overflow-hidden">
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="relative z-10 space-y-6">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500"
                    >
                      <expertise.icon className="w-7 h-7 text-primary" />
                    </motion.div>

                    {/* Title & Description */}
                    <div className="space-y-3">
                      <h3 className="font-['Bodoni_Moda',serif] text-2xl text-foreground">
                        {expertise.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {expertise.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <div className="space-y-2 pt-4 border-t border-border/50">
                      {expertise.features.map((feature, fIndex) => (
                        <motion.div
                          key={fIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: (index * 0.1) + (fIndex * 0.05) }}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span>{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-r from-primary/5 via-transparent to-primary/5 rounded-3xl p-12 border border-primary/20"
          >
            <h3 className="font-['Bodoni_Moda',serif] text-3xl md:text-4xl text-foreground mb-4">
              Vous avez une Pierre à Faire Expertiser ?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Nos experts sont à votre disposition pour une évaluation complète et sans engagement
            </p>
            <Button variant="primary" size="lg">
              Demander une Expertise
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section - Modern form + info */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-secondary/30 to-white">
        {/* Animated background elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-primary/3 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-5"
          >
            <span className="text-primary text-xs tracking-[0.3em] uppercase">Prenez Contact</span>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-7xl tracking-tight">
              Discutons de Votre
              <br />
              <span className="text-primary">Projet</span>
            </h2>
          </motion.div>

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

      {/* Footer */}
      <footer className="border-t border-border bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Gem className="w-8 h-8 text-primary" />
                <span className="font-['Bodoni_Moda',serif] text-2xl tracking-wide">Précieux</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                L'excellence en pierres précieuses depuis 1994
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="mb-5 text-foreground font-['Cormorant_Garamond',serif] text-lg">Navigation</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Collection</a></li>
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">À Propos</a></li>
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Certifications</a></li>
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Contact</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-5 text-foreground font-['Cormorant_Garamond',serif] text-lg">Services</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Expertise</a></li>
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Investissement</a></li>
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Personnalisation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors tracking-wide">Conseils</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-5 text-foreground font-['Cormorant_Garamond',serif] text-lg">Contact</h4>
              <ul className="space-y-3 text-sm text-muted-foreground tracking-wide">
                <li>Madagascar</li>
                <li>+261 XX XX XXX XX</li>
                <li>contact@precieux.mg</li>
              </ul>
              
              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                {[
                  { icon: Instagram, href: '#' },
                  { icon: Facebook, href: '#' },
                  { icon: Twitter, href: '#' },
                  { icon: Linkedin, href: '#' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ y: -3 }}
                    className="w-10 h-10 rounded-full bg-secondary border border-border flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all"
                  >
                    <social.icon className="w-4 h-4 text-muted-foreground" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground tracking-wide">
            <p>© 2026 Précieux Madagascar. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-primary transition-colors">CGV</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

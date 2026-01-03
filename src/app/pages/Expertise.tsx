import React from 'react';
import { motion } from 'motion/react';
import { 
  Gem, 
  ArrowRight,
  Award,
  Shield,
  Sparkles,
  Star,
  Truck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export default function Expertise() {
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
                Expertise
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-primary via-primary to-foreground bg-clip-text text-transparent"
              >
                & Certifications
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Nos gemmologues certifiés au service de votre confiance
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Expertise Cards Grid */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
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
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 space-y-6">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500"
                    >
                      <expertise.icon className="w-7 h-7 text-primary" />
                    </motion.div>

                    <div className="space-y-3">
                      <h3 className="font-['Bodoni_Moda',serif] text-2xl text-foreground">
                        {expertise.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {expertise.description}
                      </p>
                    </div>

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

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="primary" size="lg" onClick={() => navigate('/contact')}>
              Demander une Expertise
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

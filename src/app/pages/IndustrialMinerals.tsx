import React from 'react';
import { motion } from 'motion/react';
import { 
  Gem, 
  ArrowRight,
  Zap,
  Shield,
  Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { MineralCard } from '../components/MineralCard';

export default function IndustrialMinerals() {
  const navigate = useNavigate();

  const industrialMinerals = [
    {
      name: 'Feldspath Industriel',
      type: 'Feldspath Broyé',
      price: '25 €/tonne',
      description: 'Feldspath pulvérisé pour l\'industrie céramique et verrière',
      image: '/photo pierre/Feldspath Industriel.jpeg'
    },
    {
      name: 'Calcite Industrielle',
      type: 'Calcite Pulvérisée',
      price: '15 €/tonne',
      description: 'Calcite pour l\'industrie chimique, construction et agriculture',
      image: '/photo pierre/Calcite Industrielle.jpeg'
    },
    {
      name: 'Talc Industriel',
      type: 'Talc Micronisé',
      price: '45 €/tonne',
      description: 'Talc ultra-fin pour cosmétiques, plastiques et industries diverses',
      image: '/photo pierre/Talc Industriel.jpeg'
    },
    {
      name: 'Kaolin Industriel',
      type: 'Kaolin Premium',
      price: '35 €/tonne',
      description: 'Kaolin purifié pour l\'industrie papetière et céramique',
      image: '/photo pierre/Kaolin Industriel.jpeg'
    },
    {
      name: 'Bentonite Active',
      type: 'Bentonite Traitée',
      price: '55 €/tonne',
      description: 'Bentonite activée pour décoloration et absorbants',
      image: '/photo pierre/Bentonite Active.jpeg'
    },
    {
      name: 'Silice Industrielle',
      type: 'Sable de Silice',
      price: '20 €/tonne',
      description: 'Silice haute pureté pour verre, fonderies et construction',
      image: '/photo pierre/Silice Industrielle.jpeg'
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
            <button onClick={() => navigate('/collection')} className="text-foreground hover:text-primary transition-colors tracking-wide">Pierres Précieuses</button>
            <button onClick={() => navigate('/raw-minerals')} className="text-foreground hover:text-primary transition-colors tracking-wide">Minéraux Bruts</button>
            <button onClick={() => navigate('/industrial-minerals')} className="text-foreground hover:text-primary transition-colors tracking-wide">Minéraux Industriels</button>
            <button onClick={() => navigate('/contact')} className="text-foreground hover:text-primary transition-colors tracking-wide">Contact</button>
          </div>

          <Button size="sm" onClick={() => navigate('/contact')}>Consultation</Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-blue-50 via-background to-background">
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
                Minéraux
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-blue-600 via-primary to-foreground bg-clip-text text-transparent"
              >
                Industriels
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Minéraux de qualité industrielle pour vos besoins professionnels
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Minerals Grid */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 border border-blue-200">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-xs text-blue-600 tracking-widest uppercase font-medium">Applications Industrielles</span>
            </div>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-6xl tracking-tight">
              Solutions Minérales Professionnelles
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Minéraux traités et préparés pour les industries modernes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {industrialMinerals.map((mineral, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <MineralCard {...mineral} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="primary" size="lg" onClick={() => navigate('/raw-minerals')}>
              Voir Minéraux Bruts
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
              Demander Devis
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-secondary/30 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-4"
          >
            <h2 className="font-['Bodoni_Moda',serif] text-4xl md:text-5xl tracking-tight">
              Applications Principales
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Industrie Céramique',
                items: ['Feldspath', 'Kaolin', 'Talc']
              },
              {
                icon: Shield,
                title: 'Industrie Verrière',
                items: ['Silice', 'Feldspath', 'Calcite']
              },
              {
                icon: Award,
                title: 'Construction',
                items: ['Calcite', 'Silice', 'Bentonite']
              },
              {
                icon: Zap,
                title: 'Cosmétiques',
                items: ['Talc', 'Kaolin', 'Bentonite']
              },
              {
                icon: Shield,
                title: 'Chimie Industrielle',
                items: ['Calcite', 'Bentonite', 'Feldspath']
              },
              {
                icon: Award,
                title: 'Agriculture',
                items: ['Calcite', 'Silice', 'Bentonite']
              }
            ].map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-border bg-white hover:border-primary/50 transition-all duration-300 space-y-4"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center"
                >
                  <app.icon className="w-6 h-6 text-blue-600" />
                </motion.div>
                <h3 className="font-['Bodoni_Moda',serif] text-xl text-foreground">
                  {app.title}
                </h3>
                <ul className="space-y-2">
                  {app.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="font-['Bodoni_Moda',serif] text-4xl md:text-5xl tracking-tight">
              Besoin de minéraux industriels ?
            </h2>
            <p className="text-muted-foreground text-lg">
              Nous proposons des tarifs compétitifs pour les commandes en volume. Contactez notre équipe commerciale.
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={() => navigate('/contact')}>
            Demander un Devis
            <ArrowRight className="w-4 h-4 ml-2 inline" />
          </Button>
        </div>
      </section>
    </div>
  );
}

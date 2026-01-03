import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Gem, 
  ArrowRight,
  Sparkles,
  Shield,
  Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GemCard } from '../components/GemCard';
import { MineralCard } from '../components/MineralCard';

export default function AllCollections() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'precious' | 'raw' | 'industrial'>('precious');

  const preciousprecious = [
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

  const rawMinerals = [
    {
      name: 'Cristal de Quartz Brut',
      type: 'Quartz Naturel',
      price: '45 €/kg',
      description: 'Cristaux de quartz naturels non traités',
      image: '/photo pierre/Cristal de Quartz Brut.jpeg'
    },
    {
      name: 'Améthyste Brute',
      type: 'Quartz Violet',
      price: '65 €/kg',
      description: 'Cristaux d\'améthyste sauvage du Brésil',
      image: '/photo pierre/Améthyste Brute.jpeg'
    },
    {
      name: 'Géode d\'Agate',
      type: 'Minéral Collectible',
      price: '85 €/kg',
      description: 'Géodes d\'agate avec cristallisations spectaculaires',
      image: '/photo pierre/Géode d\'Agate.jpeg'
    },
    {
      name: 'Pyrite Brute',
      type: 'Minerai de Fer',
      price: '35 €/kg',
      description: 'Cristaux cubiques de pyrite dorée',
      image: '/photo pierre/Pyrite Brute.jpeg'
    },
    {
      name: 'Fluorite Violette',
      type: 'Fluorite Cristalline',
      price: '55 €/kg',
      description: 'Cristaux de fluorite aux couleurs vives',
      image: '/photo pierre/Fluorite Violette.jpeg'
    },
    {
      name: 'Tourmaline Noire',
      type: 'Tourmaline Cristalline',
      price: '75 €/kg',
      description: 'Baguettes de tourmaline noire brute',
      image: '/photo pierre/Tourmaline Noire.jpeg'
    }
  ];

  const industrialMinerals = [
    {
      name: 'Feldspath Industriel',
      type: 'Feldspath Broyé',
      price: '25 €/tonne',
      description: 'Feldspath pulvérisé pour industrie céramique',
      image: '/photo pierre/Feldspath Industriel.jpeg'
    },
    {
      name: 'Calcite Industrielle',
      type: 'Calcite Pulvérisée',
      price: '15 €/tonne',
      description: 'Calcite pour chimie, construction et agriculture',
      image: '/photo pierre/Calcite Industrielle.jpeg'
    },
    {
      name: 'Talc Industriel',
      type: 'Talc Micronisé',
      price: '45 €/tonne',
      description: 'Talc ultra-fin pour cosmétiques et plastiques',
      image: '/photo pierre/Talc Industriel.jpeg'
    },
    {
      name: 'Kaolin Industriel',
      type: 'Kaolin Premium',
      price: '35 €/tonne',
      description: 'Kaolin purifié pour papeterie et céramique',
      image: '/photo pierre/Kaolin Industriel.jpeg'
    },
    {
      name: 'Bentonite Active',
      type: 'Bentonite Traitée',
      price: '55 €/tonne',
      description: 'Bentonite activée pour décoloration',
      image: '/photo pierre/Bentonite Active.jpeg'
    },
    {
      name: 'Silice Industrielle',
      type: 'Sable de Silice',
      price: '20 €/tonne',
      description: 'Silice haute pureté pour verre et fonderies',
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
            <a href="#" onClick={() => navigate('/')} className="text-foreground hover:text-primary transition-colors tracking-wide">Accueil</a>
            <a href="#" onClick={() => navigate('/about')} className="text-foreground hover:text-primary transition-colors tracking-wide">À Propos</a>
            <a href="#" onClick={() => navigate('/expertise')} className="text-foreground hover:text-primary transition-colors tracking-wide">Expertise</a>
            <a href="#" onClick={() => navigate('/contact')} className="text-foreground hover:text-primary transition-colors tracking-wide">Contact</a>
          </div>

          <Button size="sm" onClick={() => navigate('/contact')}>Consultation</Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-secondary via-background to-background">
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
                Toute la
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-primary via-primary to-foreground bg-clip-text text-transparent"
              >
                Collection
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Pierres précieuses, minéraux bruts et minéraux industriels
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {[
              { id: 'precious', label: 'Pierres Précieuses', icon: '💎' },
              { id: 'raw', label: 'Minéraux Bruts', icon: '✨' },
              { id: 'industrial', label: 'Minéraux Industriels', icon: '⚙️' }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-secondary border border-border hover:border-primary/50'
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'precious' && (
              <div className="space-y-8">
                <div className="text-center space-y-4 mb-16">
                  <h2 className="font-['Bodoni_Moda',serif] text-4xl md:text-5xl tracking-tight">
                    Pierres Précieuses
                  </h2>
                  <p className="text-muted-foreground">Notre sélection de gemmes exceptionnelles</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {preciousprecious.map((gem, index) => (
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
              </div>
            )}

            {activeTab === 'raw' && (
              <div className="space-y-8">
                <div className="text-center space-y-4 mb-16">
                  <h2 className="font-['Bodoni_Moda',serif] text-4xl md:text-5xl tracking-tight">
                    Minéraux Bruts
                  </h2>
                  <p className="text-muted-foreground">Minéraux naturels à l'état cristallin</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rawMinerals.map((mineral, index) => (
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
              </div>
            )}

            {activeTab === 'industrial' && (
              <div className="space-y-8">
                <div className="text-center space-y-4 mb-16">
                  <h2 className="font-['Bodoni_Moda',serif] text-4xl md:text-5xl tracking-tight">
                    Minéraux Industriels
                  </h2>
                  <p className="text-muted-foreground">Solutions minérales pour applications professionnelles</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
              </div>
            )}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <Button variant="primary" size="lg" onClick={() => navigate('/contact')}>
              Nous Contacter pour Plus d'Informations
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

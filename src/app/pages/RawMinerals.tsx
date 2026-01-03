import React from 'react';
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
import { MineralCard } from '../components/MineralCard';

export default function RawMinerals() {
  const navigate = useNavigate();

  const rawMinerals = [
    {
      name: 'Cristal de Quartz Brut',
      type: 'Quartz Naturel',
      price: '45 €/kg',
      description: 'Cristaux de quartz naturels non traités, parfaits pour la collection',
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
      description: 'Géodes d\'agate avec cristallisations internes spectaculaires',
      image: '/photo pierre/Géode d\'Agate.jpeg'
    },
    {
      name: 'Pyrite Brute',
      type: 'Minerai de Fer',
      price: '35 €/kg',
      description: 'Cristaux cubiques de pyrite dorée, très prisés des collectionneurs',
      image: '/photo pierre/Pyrite Brute.jpeg'
    },
    {
      name: 'Fluorite Violette',
      type: 'Fluorite Cristalline',
      price: '55 €/kg',
      description: 'Cristaux de fluorite aux couleurs vives et pures',
      image: '/photo pierre/Fluorite Violette.jpeg'
    },
    {
      name: 'Tourmaline Noire',
      type: 'Tourmaline Cristalline',
      price: '75 €/kg',
      description: 'Baguettes de tourmaline noire brute, très énergétique',
      image: '/photo pierre/Tourmaline Noire.jpeg'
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
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-purple-50 via-background to-background">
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
                className="block bg-gradient-to-r from-purple-600 via-primary to-foreground bg-clip-text text-transparent"
              >
                Bruts
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Collection de minéraux naturels, cristallisés et bruts de Madagascar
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
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-purple-50 border border-purple-200">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-purple-600 tracking-widest uppercase font-medium">Natifs et Cristallisés</span>
            </div>
            <h2 className="font-['Bodoni_Moda',serif] text-5xl md:text-6xl tracking-tight">
              Notre Collection Brute
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explorez nos minéraux à l'état naturel, préservés dans leur forme originelle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="primary" size="lg" onClick={() => navigate('/industrial-minerals')}>
              Voir Minéraux Industriels
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/contact')}>
              Commander
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-secondary/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Minéraux Authentiques',
                description: 'Tous nos minéraux sont naturels et certifiés authentiques'
              },
              {
                icon: Shield,
                title: 'Qualité Vérifiée',
                description: 'Chaque échantillon est inspecté pour sa pureté et son éclat'
              },
              {
                icon: Award,
                title: 'Collection Exclusive',
                description: 'Des specimens rares et exceptionnels du monde entier'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center space-y-4"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto"
                >
                  <feature.icon className="w-8 h-8 text-purple-600" />
                </motion.div>
                <h3 className="font-['Bodoni_Moda',serif] text-2xl text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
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
              Intéressé par nos minéraux ?
            </h2>
            <p className="text-muted-foreground text-lg">
              Contactez-nous pour des tarifs de gros ou des commandes personnalisées
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={() => navigate('/contact')}>
            Nous Contacter
            <ArrowRight className="w-4 h-4 ml-2 inline" />
          </Button>
        </div>
      </section>
    </div>
  );
}

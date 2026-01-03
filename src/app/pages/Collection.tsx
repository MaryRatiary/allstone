import React from 'react';
import { motion } from 'motion/react';
import { 
  Gem, 
  ArrowRight,
  ChevronDown,
  Shield,
  Sparkles,
  Award,
  Truck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GemCard } from '../components/GemCard';

export default function Collection() {
  const navigate = useNavigate();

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
        <div className="absolute inset-0 opacity-10">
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
        </div>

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
                Collection
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block bg-gradient-to-r from-primary via-primary to-foreground bg-clip-text text-transparent"
              >
                Exclusive
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Découvrez notre sélection de pierres précieuses rares et certifiées
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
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
            <Button variant="primary" size="lg" onClick={() => navigate('/')}>
              Retour à l'accueil
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

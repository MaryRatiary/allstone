import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  terms: boolean;
}

interface ContactFormProps {
  recipientEmail?: string;
}

export function ContactForm({ recipientEmail = 'maryratiary@gmail.com' }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    terms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message || !formData.terms) {
      setSubmitStatus('error');
      setErrorMessage('Veuillez remplir tous les champs et accepter les conditions.');
      setTimeout(() => setSubmitStatus('idle'), 5000);
      return;
    }

    setIsSubmitting(true);

    try {
      // Créer un FormData pour l'envoi
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);
      formDataToSend.append('_captcha', 'false');
      formDataToSend.append('_next', window.location.href); // Redirection après envoi

      // Utiliser FormSubmit.co en méthode POST standard
      const response = await fetch(`https://formsubmit.co/${recipientEmail}`, {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          terms: false,
        });
        
        // Envoyer aussi une copie à l'utilisateur
        try {
          await fetch(`https://formsubmit.co/${formData.email}`, {
            method: 'POST',
            body: new FormData(Object.assign(new FormData(), {
              name: 'All Stone Madagascar',
              email: recipientEmail,
              subject: `Confirmation: ${formData.subject}`,
              message: `Merci pour votre message!\n\nNous avons bien reçu votre demande concernant "${formData.subject}".\n\nNous vous recontacterons dans les 2 heures.\n\nCordialement,\nAll Stone Madagascar`,
              _captcha: 'false'
            }))
          });
        } catch (error) {
          console.error('Erreur lors de l\'envoi de la confirmation:', error);
        }

        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        throw new Error('Erreur lors de l\'envoi');
      }
    } catch (error: any) {
      setSubmitStatus('error');
      setErrorMessage('Une erreur est survenue. Veuillez réessayer ou nous contacter directement.');
      console.error('Form submission error:', error);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="space-y-2"
        >
          <label className="text-sm font-medium text-foreground tracking-wide">
            Nom Complet
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Jean Dupont"
            className="w-full px-5 py-3.5 rounded-xl border border-border bg-white hover:border-primary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
          />
        </motion.div>

        {/* Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="space-y-2"
        >
          <label className="text-sm font-medium text-foreground tracking-wide">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jean@exemple.com"
            className="w-full px-5 py-3.5 rounded-xl border border-border bg-white hover:border-primary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
          />
        </motion.div>
      </div>

      {/* Subject */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="space-y-2"
      >
        <label className="text-sm font-medium text-foreground tracking-wide">
          Sujet
        </label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-5 py-3.5 rounded-xl border border-border bg-white hover:border-primary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
        >
          <option value="">Sélectionner un sujet</option>
          <option value="Expertise Pierre Précieuse">Expertise Pierre Précieuse</option>
          <option value="Achat de Pierre">Achat de Pierre</option>
          <option value="Consultation Investissement">Consultation Investissement</option>
          <option value="Question Générale">Question Générale</option>
        </select>
      </motion.div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45 }}
        className="space-y-2"
      >
        <label className="text-sm font-medium text-foreground tracking-wide">
          Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Décrivez votre demande en détail..."
          rows={6}
          className="w-full px-5 py-3.5 rounded-xl border border-border bg-white hover:border-primary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
        />
      </motion.div>

      {/* Checkbox */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-3"
      >
        <input
          type="checkbox"
          name="terms"
          id="terms"
          checked={formData.terms}
          onChange={handleChange}
          className="w-5 h-5 rounded cursor-pointer accent-primary"
        />
        <label htmlFor="terms" className="text-xs text-muted-foreground cursor-pointer">
          J'accepte les conditions et la politique de confidentialité
        </label>
      </motion.div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl"
        >
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-sm text-green-700">Votre message a été envoyé avec succès! ✓ Nous vous recontacterons bientôt.</p>
        </motion.div>
      )}

      {submitStatus === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl"
        >
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-sm text-red-700">{errorMessage}</p>
        </motion.div>
      )}

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55 }}
      >
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⏳
              </motion.span>
              {' '}Envoi en cours...
            </>
          ) : (
            <>
              Envoyer le Message
              <ArrowRight className="w-4 h-4 ml-2 inline" />
            </>
          )}
        </Button>
      </motion.div>

      {/* Response time info */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="text-xs text-muted-foreground text-center pt-2"
      >
        ⏱️ Nous vous recontacterons dans les 2 heures
      </motion.p>

      {/* Contact info */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.65 }}
        className="pt-4 text-center"
      >
        <p className="text-xs text-muted-foreground">
          Ou contactez-nous directement : <br />
          <span className="text-primary font-medium">+261 32 31 084 80</span> | 
          <span className="text-primary font-medium ml-2">allstonemada@gmail.com</span>
        </p>
      </motion.div>
    </form>
  );
}

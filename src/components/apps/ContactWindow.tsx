import React, { useState } from 'react';
import { Mail, Send, User, MessageSquare, CheckCircle, MapPin, Linkedin, Github, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import { Window } from '../desktop/Window';
import { profile } from '@/data/profile';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address').max(255),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
});

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
};

export const ContactWindow: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    if (!profile.email) {
      toast({ title: 'Message not sent', description: 'The contact form is not set up yet.', variant: 'destructive' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nReply to: ${formData.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <Window id="contact" title="Contact" icon={<Mail className="w-4 h-4" />}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center h-full text-center space-y-4 py-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
            className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center"
          >
            <CheckCircle className="w-8 h-8 text-emerald-500" />
          </motion.div>
          <h3 className="text-xl font-semibold text-foreground font-display">Almost done</h3>
          <p className="text-muted-foreground text-sm max-w-xs">
            Your email app should have opened with the message filled in. Press send there to deliver it.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: '', email: '', message: '' });
            }}
          >
            Write another message
          </Button>
        </motion.div>
      </Window>
    );
  }

  return (
    <Window id="contact" title="Contact" icon={<Mail className="w-4 h-4" />} minWidth={300}>
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
        className="space-y-6"
      >
        {/* Contact Info */}
        <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            ...(profile.email ? [{ icon: <Mail className="w-4 h-4 text-primary" />, text: profile.email }] : []),
            ...(profile.location ? [{ icon: <MapPin className="w-4 h-4 text-primary" />, text: profile.location }] : []),
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -2 }}
              className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group cursor-default"
            >
              {item.icon}
              <span className="text-xs text-muted-foreground group-hover:text-foreground truncate">
                {item.text}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.form variants={fadeUp} onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground flex items-center gap-2">
              <User className="w-4 h-4" />
              Your Name
            </label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Smith"
              className="bg-secondary/30 border-border/50 focus:border-primary/50"
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="bg-secondary/30 border-border/50 focus:border-primary/50"
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted-foreground flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Message
            </label>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows={4}
              className="bg-secondary/30 border-border/50 resize-none focus:border-primary/50"
            />
            {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
          </div>

          <Button type="submit" className="w-full gap-2 bg-gradient-primary hover:opacity-90 transition-opacity">
            <Send className="w-4 h-4" />
            Open in email app
          </Button>
        </motion.form>

        {/* Social Links */}
        <motion.div variants={fadeUp} className="pt-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground mb-3">Or connect with me on</p>
          <div className="flex gap-3">
            {[
              { icon: <Linkedin className="w-5 h-5" />, href: profile.linkedin, label: 'LinkedIn' },
              { icon: <Github className="w-5 h-5" />, href: profile.github, label: 'GitHub' },
              { icon: <Twitter className="w-5 h-5" />, href: profile.twitter, label: 'Twitter' },
            ].filter((social) => social.href).map((social, i) => (
              <motion.a
                key={i}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2.5 rounded-lg bg-secondary/30 hover:bg-primary/20 hover:text-primary transition-colors text-muted-foreground"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Window>
  );
};

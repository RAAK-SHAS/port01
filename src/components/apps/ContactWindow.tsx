import React, { useState } from 'react';
import { Mail, Send, User, MessageSquare, CheckCircle, Loader2, MapPin, Phone, Linkedin, Github, Twitter } from 'lucide-react';
import { Window } from '../desktop/Window';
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

export const ContactWindow: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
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

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
  };

  if (isSubmitted) {
    return (
      <Window id="contact" title="Contact" icon={<Mail className="w-4 h-4" />}>
        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-8">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">Message Sent!</h3>
          <p className="text-muted-foreground text-sm max-w-xs">
            Thank you for reaching out. I'll review your message and get back to you within 24 hours.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: '', email: '', message: '' });
            }}
          >
            Send Another Message
          </Button>
        </div>
      </Window>
    );
  }

  return (
    <Window id="contact" title="Contact" icon={<Mail className="w-4 h-4" />} minWidth={300}>
      <div className="space-y-6">
        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href="mailto:hello@johndoe.dev"
            className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
          >
            <Mail className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground group-hover:text-foreground truncate">
              hello@johndoe.dev
            </span>
          </a>
          <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">San Francisco, CA</span>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground">Available for calls</span>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
              className="bg-secondary/30 border-border/50"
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
              className="bg-secondary/30 border-border/50"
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
              className="bg-secondary/30 border-border/50 resize-none"
            />
            {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
          </div>

          <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </Button>
        </form>

        {/* Social Links */}
        <div className="pt-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground mb-3">Or connect with me on</p>
          <div className="flex gap-3">
            <a
              href="#"
              className="p-2 rounded-lg bg-secondary/30 hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg bg-secondary/30 hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg bg-secondary/30 hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </Window>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ArrowRight, Eye, EyeOff, Lightbulb } from 'lucide-react';
import { playSoundDirect } from '@/hooks/useSoundEffects';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [time, setTime] = useState(new Date());
  const [showInput, setShowInput] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [failCount, setFailCount] = useState(0);
  const [unlocking, setUnlocking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);

  // Keyboard users can open the password box too
  useEffect(() => {
    const open = (e: KeyboardEvent) => {
      if (e.key === 'Enter') setShowInput(true);
    };
    window.addEventListener('keydown', open);
    return () => window.removeEventListener('keydown', open);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  const positiveWords = [
    'yes', 'yeah', 'yep', 'yup', 'sure', 'absolutely', 'definitely', 'certainly',
    'of course', 'indeed', 'affirmative', 'totally', 'obviously', 'naturally',
    'right', 'correct', 'ok', 'okay', 'agreed', 'si', 'oui', 'ja', 'da',
    'haan', 'hai', 'yea', 'aye', 'roger', 'surely', 'gladly', 'positively',
    'without a doubt', 'for sure', 'why not', 'you bet', 'hell yes', 'hell yeah',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (positiveWords.includes(password.toLowerCase().trim())) {
      setUnlocking(true);
      setError(false);
      playSoundDirect('unlock');
      setTimeout(onUnlock, 1000);
    } else {
      const newCount = failCount + 1;
      setFailCount(newCount);
      setError(true);
      setPassword('');
      playSoundDirect('error');
      if (newCount >= 3) {
        setShowHint(true);
      }
      setTimeout(() => setError(false), 1500);
    }
  };

  const handleScreenClick = () => {
    if (!showInput && !unlocking) {
      setShowInput(true);
    }
  };

  return (
    <AnimatePresence>
      {!unlocking ? (
        <motion.div
          className="fixed inset-0 z-[99998] flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden"
          onClick={handleScreenClick}
          exit={{ opacity: 0, y: -60, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-background">
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at 30% 20%, hsl(var(--primary) / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, hsl(var(--primary) / 0.05) 0%, transparent 50%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
                backgroundSize: '80px 80px',
              }}
            />
          </div>

          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-primary/20"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            />
          ))}

          {/* Clock */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={showInput ? { opacity: 1, y: -40, scale: 0.85 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center"
          >
            <motion.h1
              className="text-8xl md:text-9xl font-bold text-foreground font-display tracking-tight"
              style={{
                textShadow: '0 0 80px hsl(var(--primary) / 0.15)',
              }}
            >
              {formatTime(time)}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground mt-2 font-medium"
            >
              {formatDate(time)}
            </motion.p>
          </motion.div>

          {/* Lock icon / prompt */}
          <AnimatePresence mode="wait">
            {!showInput ? (
              <motion.div
                key="lock-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 mt-12 flex flex-col items-center gap-3"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Lock className="w-6 h-6 text-muted-foreground" />
                </motion.div>
                <p className="text-sm text-muted-foreground/70">Click anywhere to unlock</p>
              </motion.div>
            ) : (
              <motion.div
                key="password-form"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="relative z-10 mt-8 flex flex-col items-center gap-4 w-full max-w-sm px-6"
                onClick={(e) => e.stopPropagation()}
              >
                {/* User avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/20 flex items-center justify-center shadow-lg"
                >
                  <span className="text-3xl font-bold text-primary font-display">H</span>
                </motion.div>

                <p className="text-foreground font-semibold text-lg">Hemant</p>

                {/* Password input */}
                <form onSubmit={handleSubmit} className="w-full space-y-3">
                  <div className="relative">
                    <motion.div
                      animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                      transition={{ duration: 0.4 }}
                    >
                      <input
                        ref={inputRef}
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password..."
                        className={`w-full px-4 py-3 pr-20 rounded-xl bg-secondary/40 backdrop-blur-sm border text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-all ${
                          error
                            ? 'border-destructive/60 shadow-[0_0_15px_hsl(var(--destructive)/0.2)]'
                            : 'border-border/30 focus:border-primary/50 focus:shadow-[0_0_15px_hsl(var(--primary)/0.1)]'
                        }`}
                      />
                    </motion.div>

                    {/* Eye toggle */}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-primary/20 hover:bg-primary/30 text-primary transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Error message */}
                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-destructive text-center"
                      >
                        {failCount >= 3
                          ? 'Okay okay, the password is "yes" 😄'
                          : `Wrong password. Try again! (${failCount}/3 attempts)`
                        }
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>

                <button
                  type="button"
                  onClick={() => { setUnlocking(true); setTimeout(onUnlock, 600); }}
                  className="text-sm text-primary underline underline-offset-4"
                >
                  Skip to portfolio
                </button>

                {/* Hint button */}
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-primary transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide hint' : 'Need a hint?'}</span>
                </button>

                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="w-full overflow-hidden"
                    >
                      <div className="px-4 py-3 rounded-xl bg-primary/5 border border-primary/10 text-center">
                        <p className="text-xs text-muted-foreground mb-1">💡 Hint</p>
                        <p className="text-sm text-foreground font-medium">
                          "Will you hire me?"
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-1">
                          Answer the question as the password
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom bar */}
          <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1.5 }}
              className="text-[11px] text-muted-foreground"
            >
              Portfolio OS • Hemant
            </motion.p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="unlocking"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, scale: 1.1, y: -40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99998] flex flex-col items-center justify-center bg-background"
        >
          <motion.div
            animate={{ scale: [1, 1.3, 0], rotate: [0, 0, 90] }}
            transition={{ duration: 0.6 }}
          >
            <Unlock className="w-10 h-10 text-primary" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

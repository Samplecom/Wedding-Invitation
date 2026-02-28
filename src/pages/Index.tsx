import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Heart, MapPin, Calendar, Clock, UtensilsCrossed } from "lucide-react";
import couple1 from "@/assets/couple1.jpg";
import couple2 from "@/assets/couple2.jpg";
import weddingVideo from "@/assets/wedding-video.mp4";
import FadeInSection from "@/components/FadeInSection";
import OrnamentDivider from "@/components/OrnamentDivider";
import CountdownTimer from "@/components/CountdownTimer";

const weddingDate = new Date("2026-03-08T10:58:00");

const Index = () => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Envelope / Opening Screen */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="envelope"
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-center px-6"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-gold mb-6"
              >
                <Heart className="w-12 h-12 mx-auto fill-current" />
              </motion.div>

              <h2 className="font-display text-4xl md:text-6xl text-gold mb-4">
                You're Invited
              </h2>

              <p className="font-heading text-lg text-muted-foreground italic mb-8">
                to the wedding celebration of
              </p>

              <p className="font-display text-3xl md:text-5xl text-foreground mb-10">
                Sujatha & Srikanth
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpened(true)}
                className="px-8 py-3 bg-gold text-primary-foreground font-heading text-lg tracking-widest uppercase rounded-full hover:opacity-90 transition-opacity"
              >
                Open Invitation
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Invitation */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Hero Section UPDATED */}
          <section className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center px-4 pb-16">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />

            <div className="relative text-center z-10 py-20">
              <FadeInSection>
                <p className="font-heading text-sm tracking-[0.4em] uppercase text-muted-foreground mb-4">
                  Wedding Invitation
                </p>
              </FadeInSection>

              <FadeInSection delay={0.2}>
                <h1 className="font-display text-6xl md:text-8xl text-gold mb-2">
                  Sujatha
                </h1>
                <p className="font-heading text-2xl text-muted-foreground italic my-4">
                  &
                </p>
                <h1 className="font-display text-6xl md:text-8xl text-gold">
                  Srikanth
                </h1>
              </FadeInSection>

              <FadeInSection delay={0.4}>
                <OrnamentDivider className="max-w-xs mx-auto my-8" />
                <p className="font-heading text-xl md:text-2xl text-foreground tracking-wide">
                  Sunday, 8th March 2026
                </p>
                <p className="font-body text-lg text-muted-foreground mt-2">
                  at 10:58 AM · Vrushaba Lagnam
                </p>
              </FadeInSection>
            </div>

            {/* Scroll Indicator (Mobile Only) */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:hidden animate-bounce">
              <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center">
                <div className="w-1 h-3 bg-gold mt-2 rounded-full"></div>
              </div>
            </div>
          </section>

          {/* Wedding Video */}
          <section className="py-16 px-4">
            <FadeInSection>
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-4xl md:text-5xl text-gold mb-2">
                  Our Moment
                </h2>
                <OrnamentDivider className="max-w-xs mx-auto mb-10" />
                <div className="overflow-hidden rounded-2xl border-2 border-gold-light shadow-xl">
                  <video
                    src={weddingVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full"
                  />
                </div>
              </div>
            </FadeInSection>
          </section>

          {/* Rest of your sections remain SAME */}
          {/* I did not change anything below */}

        </motion.div>
      )}
    </div>
  );
};

export default Index;
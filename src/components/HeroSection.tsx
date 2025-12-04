import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import batteryWorker from "@/assets/battery-work.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 py-16 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          {/* Left Column - Image */}
          <div className="relative order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={batteryWorker}
                alt="Pekerja membawa aki"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary rounded-full opacity-20 blur-3xl" />
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8 order-1 md:order-2">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                Battman,
                <span className="block text-primary">Usaha Mandiri,</span>
                <span className="block">Hasil Nyata</span>
              </h1>
              <div className="h-1 w-24 bg-primary rounded-full" />
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              Peluang emas menjadi pengusaha energi otomotif dengan pendampingan penuh dari AIS AKI Group
            </p>

            <Button
              size="lg"
              className="bg-[hsl(142,71%,45%)] text-white hover:bg-[hsl(142,71%,40%)] shadow-bold text-lg px-8 py-6 rounded-full font-semibold transition-all hover:scale-105"
              asChild
            >
              <a
                href="https://wa.me/628112642415?text=Halo,%20Saya%20tertarik%20dengan%20program%20Battman.%20%20Bisakah%20saya%20mendapatkan%20informasi%20lebih%20detail%20terkait%20program%20tersebut?"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default HeroSection;

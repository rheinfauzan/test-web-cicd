import { Button } from "@/components/ui/button";
import { MessageCircle, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Hubungi Kami",
    description: "Klik tombol WhatsApp dan sampaikan ketertarikan Anda untuk bergabung dengan program Battman",
  },
  {
    number: "02",
    title: "Penjelasan & Kesepahaman",
    description: "Tim kami akan menjelaskan detail program dan melakukan persamaan pemahaman dengan Anda",
  },
  {
    number: "03",
    title: "Kesepakatan dan penandatanganan Perjanjian",
    description: "Setelah sepakat, kita akan menandatangani perjanjian kerjasama secara resmi",
  },
  {
    number: "04",
    title: "Realisasi modal usaha",
    description: "Kami akan merealisasikan modal usaha sesuai kesepakatan untuk memulai bisnis Anda",
  },
  {
    number: "05",
    title: "Setup dan pembekalan",
    description: "Kami akan membantu setup bisnis dan memberikan pembekalan yang diperlukan",
  },
  {
    number: "06",
    title: "Usaha mulai berjalan",
    description: "Bisnis Anda mulai berjalan dengan dukungan penuh dari tim Ais Aki Group",
  },
];

const CTASection = () => {
  return (
    <section className="relative py-20 md:py-32 bg-foreground text-background overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Cara Bergabung dengan <span className="text-primary">Battman</span>
            </h2>
            <p className="text-xl text-background/80">
              Proses mudah dan cepat untuk memulai perjalanan bisnis Anda
            </p>
          </div>

          {/* Steps */}
          <div className="grid gap-8 md:grid-cols-2 mb-16">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-background/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-background/10 hover:border-primary transition-all duration-300 group"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center text-2xl font-bold text-primary-foreground group-hover:scale-110 transition-transform duration-300">
                      {step.number}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      {step.title}
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </h3>
                    <p className="text-background/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center space-y-6">
            <p className="text-2xl font-semibold">
              Siap memulai perjalanan sukses Anda?
            </p>
            <Button
              size="lg"
              className="bg-[hsl(142,71%,45%)] text-white hover:bg-[hsl(142,71%,40%)] shadow-bold text-xl px-12 py-8 rounded-full font-bold transition-all hover:scale-105"
              asChild
            >
              <a
                href="https://wa.me/628112642415?text=Halo,%20Saya%20tertarik%20dengan%20program%20Battman.%20%20Bisakah%20saya%20mendapatkan%20informasi%20lebih%20detail%20terkait%20program%20tersebut?"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                Hubungi via WhatsApp Sekarang
              </a>
            </Button>
            <p className="text-sm text-background/60">
              Tim kami siap melayani konsultasi Anda kapan saja
            </p>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
    </section>
  );
};

export default CTASection;

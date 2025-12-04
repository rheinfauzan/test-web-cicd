import { Coins, GraduationCap, TrendingUp, Headphones, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: Coins,
    title: "Modal Terjangkau",
    description: "Investasi awal yang reasonable dengan sistem pembayaran yang fleksibel dan mudah dijangkau",
  },
  {
    icon: GraduationCap,
    title: "Training Langsung dari Ahli",
    description: "Pelatihan komprehensif dari manajemen AIS AKI Group hingga Anda benar-benar siap mandiri",
  },
  {
    icon: TrendingUp,
    title: "Produk Fast Moving",
    description: "Aki adalah produk yang selalu dibutuhkan pasar, permintaan tinggi sepanjang tahun",
  },
  {
    icon: Headphones,
    title: "Support Bisnis Berkelanjutan",
    description: "Pendampingan dan dukungan operasional tidak berhenti setelah training selesai",
  },
  {
    icon: DollarSign,
    title: "Potensi Pendapatan Tinggi",
    description: "Target pendapatan setara atau bahkan melebihi UMR dengan kerja keras dan konsistensi",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Keuntungan Bergabung dengan <span className="text-primary">Battman</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Berbagai kemudahan dan keuntungan menanti Anda sebagai mitra Battman
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-elegant group cursor-pointer"
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

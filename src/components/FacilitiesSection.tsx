import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const facilities = [
  "Perlindungan area eksklusif untuk mitra",
  "Jaminan buyback barang",
  "Pendampingan usaha",
  "Dukungan pemasaran dan promosi",
  "Akses modal pengembangan",
  "Identitas toko online",
  "Identitas toko offline/papan nama",
  "Atribut personal BATT MAN",
  "Persediaan awal barang",
  "Peralatan usaha(Baterai tester, Kabel jumper, Toolkit, dll)",
  "Pelatihan kompetensi awal",
  "Dukungan teknologi",
];

const FacilitiesSection = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Fasilitas <span className="text-primary">Kemitraan</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Paket lengkap untuk kesuksesan bisnis Anda
            </p>
          </div>

          <Card className="shadow-bold border-2">
            <CardContent className="p-8 md:p-12">
              <div className="grid gap-6 md:grid-cols-2">
                {facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="flex gap-4 items-start group"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Check className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <p className="text-base leading-relaxed pt-1">
                      {facility}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;

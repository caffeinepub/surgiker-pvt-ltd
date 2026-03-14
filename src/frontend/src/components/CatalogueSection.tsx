import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRequestCatalogue } from "@/hooks/useQueries";
import { BookOpen, CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const countries = [
  "India",
  "Nepal",
  "Bangladesh",
  "Sri Lanka",
  "Myanmar",
  "Thailand",
  "Other",
];

export function CatalogueSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    country: "",
  });
  const { mutate, isPending, isSuccess, isError } = useRequestCatalogue();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form);
  };

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  if (isSuccess) {
    return (
      <section id="catalogue" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div
            data-ocid="catalogue.success_state"
            className="max-w-lg mx-auto text-center py-16"
          >
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="font-display text-2xl font-bold text-primary mb-2">
              Catalogue Request Received!
            </h3>
            <p className="text-muted-foreground">
              Thank you. We'll send you our product catalogue shortly.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="catalogue" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="w-14 h-14 navy-gradient rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <h2 className="section-heading">Request Our Free Catalogue</h2>
            <p className="section-subheading">
              Get our comprehensive product catalogue with complete
              specifications and pricing
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-card p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="cat-name">Full Name *</Label>
                <Input
                  id="cat-name"
                  data-ocid="catalogue.name_input"
                  placeholder="Dr. John Smith"
                  required
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cat-email">Email Address *</Label>
                <Input
                  id="cat-email"
                  type="email"
                  data-ocid="catalogue.email_input"
                  placeholder="you@hospital.com"
                  required
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cat-company">Company / Hospital *</Label>
                <Input
                  id="cat-company"
                  data-ocid="catalogue.company_input"
                  placeholder="City Hospital"
                  required
                  value={form.company}
                  onChange={(e) => set("company", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cat-phone">Phone Number *</Label>
                <Input
                  id="cat-phone"
                  data-ocid="catalogue.phone_input"
                  placeholder="+91 98300 XXXXX"
                  required
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Country *</Label>
              <Select
                required
                value={form.country}
                onValueChange={(val) => set("country", val)}
              >
                <SelectTrigger data-ocid="catalogue.country_select">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {isError && (
              <p className="text-destructive text-sm">
                Something went wrong. Please try again.
              </p>
            )}

            <Button
              type="submit"
              data-ocid="catalogue.submit_button"
              disabled={isPending}
              className="w-full bg-primary hover:bg-primary/90"
              size="lg"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending Request...
                </>
              ) : (
                "Request Free Catalogue"
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

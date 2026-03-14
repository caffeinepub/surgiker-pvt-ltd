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
import { Textarea } from "@/components/ui/textarea";
import { useSubmitInquiry } from "@/hooks/useQueries";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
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
const productInterests = [
  "Surgical Instruments",
  "Dental Instruments",
  "Veterinary Instruments",
  "Single Use Instruments",
  "All Products",
];

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    productInterest: "",
    message: "",
  });
  const { mutate, isPending, isSuccess, isError } = useSubmitInquiry();

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form);
  };

  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Contact &amp; Inquiry</h2>
          <p className="section-subheading">
            Reach out to us for product inquiries and orders
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {isSuccess ? (
              <div
                data-ocid="inquiry.success_state"
                className="bg-white rounded-2xl shadow-card p-10 text-center"
              >
                <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="font-display text-2xl font-bold text-primary mb-2">
                  Inquiry Submitted!
                </h3>
                <p className="text-muted-foreground">
                  Thank you for your inquiry. Our team will contact you within
                  24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-card p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="inq-name">Full Name *</Label>
                    <Input
                      id="inq-name"
                      data-ocid="inquiry.name_input"
                      placeholder="Dr. Jane Doe"
                      required
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="inq-email">Email Address *</Label>
                    <Input
                      id="inq-email"
                      type="email"
                      data-ocid="inquiry.email_input"
                      placeholder="you@hospital.com"
                      required
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="inq-phone">Phone Number *</Label>
                    <Input
                      id="inq-phone"
                      data-ocid="inquiry.phone_input"
                      placeholder="+91 98300 XXXXX"
                      required
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Country *</Label>
                    <Select
                      required
                      value={form.country}
                      onValueChange={(val) => set("country", val)}
                    >
                      <SelectTrigger data-ocid="inquiry.country_select">
                        <SelectValue placeholder="Select country" />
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
                </div>

                <div className="space-y-1.5">
                  <Label>Product Interest *</Label>
                  <Select
                    required
                    value={form.productInterest}
                    onValueChange={(val) => set("productInterest", val)}
                  >
                    <SelectTrigger data-ocid="inquiry.product_select">
                      <SelectValue placeholder="Select product category" />
                    </SelectTrigger>
                    <SelectContent>
                      {productInterests.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="inq-msg">Message</Label>
                  <Textarea
                    id="inq-msg"
                    data-ocid="inquiry.textarea"
                    placeholder="Please describe your requirements, quantities needed, and any specific questions..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                  />
                </div>

                {isError && (
                  <p className="text-destructive text-sm">
                    Something went wrong. Please try again.
                  </p>
                )}

                <Button
                  type="submit"
                  data-ocid="inquiry.submit_button"
                  disabled={isPending}
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Inquiry"
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="navy-gradient rounded-2xl p-8 text-white">
              <h3 className="font-display text-xl font-bold mb-6">
                Get In Touch
              </h3>
              <div className="space-y-5">
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-blue-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm mb-0.5">Address</div>
                    <div className="text-blue-100 text-sm">
                      Surgiker Pvt Ltd
                      <br />
                      12, Industrial Area, Sector IV
                      <br />
                      Kolkata - 700 089
                      <br />
                      West Bengal, India
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail className="h-5 w-5 text-blue-300 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm mb-0.5">Email</div>
                    <a
                      href="mailto:info@surgiker.com"
                      className="text-blue-100 text-sm hover:text-white"
                    >
                      info@surgiker.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="h-5 w-5 text-blue-300 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm mb-0.5">Phone</div>
                    <a
                      href="tel:+919830000000"
                      className="text-blue-100 text-sm hover:text-white"
                    >
                      +91 98300 XXXXX
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 text-blue-300 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm mb-0.5">
                      Business Hours
                    </div>
                    <div className="text-blue-100 text-sm">
                      Mon – Sat: 9:00 AM – 6:00 PM IST
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-card p-6">
              <h4 className="font-semibold text-primary mb-3">
                Export Markets
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "India",
                  "Nepal",
                  "Bangladesh",
                  "Sri Lanka",
                  "Myanmar",
                  "Thailand",
                  "Malaysia",
                  "Singapore",
                ].map((country) => (
                  <span
                    key={country}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-primary font-medium"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

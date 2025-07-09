import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Header from "@/components/Header";
import { toast } from "sonner";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-4">Contact Us</h1>
              <div className="flex items-center justify-center gap-2 text-xl text-primary">
                <Phone className="h-6 w-6" />
                <span className="font-semibold">(02) 3456 7890</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Quote Information */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-card-foreground">
                    Do you want to get a quote for a cleaning service?
                  </CardTitle>
                  <p className="text-lg text-muted-foreground">
                    You can do that online!
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <p className="text-foreground">Click the yellow "Quote Me" button below</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Select your service type, then enter information about your home</li>
                      <li>• We'll use that calculate the time needed to give your home a thorough clean</li>
                      <li>• Customise your service with optional extras</li>
                      <li>• Your quote will be displayed in the order summary</li>
                    </ul>
                  </div>
                  
                  <Button 
                    asChild 
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-yellow-900 font-semibold text-lg py-6"
                  >
                    <Link to="/booking">Quote Me</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Form */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-card-foreground">
                    Send us a message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background border-input"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background border-input"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-background border-input"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="bg-background border-input min-h-[120px]"
                        placeholder="Tell us about your cleaning needs..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full"
                    >
                      Submit
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactUs;
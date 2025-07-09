import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Phone, Mail, MessageSquare, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import { toast } from "sonner";
import Footer from "@/components/Footer";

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
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 pt-20 sm:pt-24 lg:pt-28">
      <Header />
      
      <main>
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-foreground mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Get In Touch
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Ready to experience the cleanest home of your life? We're here to help make it happen.
              </p>
              <div className="flex items-center justify-center gap-3 text-2xl">
                <div className="flex items-center gap-3 bg-primary/10 rounded-full px-6 py-3">
                  <Phone className="h-6 w-6 text-primary" />
                  <span className="font-bold text-primary">(02) 3456 7890</span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Quote Information Card */}
              <div className="space-y-8">
                <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-primary/20 rounded-full">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-2xl text-card-foreground">
                        Get Your Quote Online
                      </CardTitle>
                    </div>
                    <p className="text-lg text-muted-foreground">
                      Fast, easy, and accurate pricing in just a few clicks!
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="grid gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm mt-1">1</div>
                          <p className="text-foreground">Select your service type and enter home details</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm mt-1">2</div>
                          <p className="text-foreground">We calculate the perfect cleaning time</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm mt-1">3</div>
                          <p className="text-foreground">Customize with optional extras</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm mt-1">4</div>
                          <p className="text-foreground">See your instant quote in the order summary</p>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      asChild 
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-yellow-900 font-bold text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Link to="/booking">
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Get My Quote Now
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Contact Info */}
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardContent className="p-6">
                    <div className="grid gap-4">
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <span className="text-foreground font-medium">(02) 3456 7890</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <span className="text-foreground font-medium">hello@tidystar.com.au</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card className="bg-card/80 backdrop-blur-sm border-border shadow-xl">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-full">
                      <MessageSquare className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl text-card-foreground">
                      Send us a message
                    </CardTitle>
                  </div>
                  <p className="text-muted-foreground">
                    Have questions? We'd love to hear from you.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-foreground">Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20"
                          placeholder="(02) 1234 5678"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-foreground">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20 min-h-[120px] resize-none"
                        placeholder="Tell us about your cleaning needs or any questions you have..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Mail className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
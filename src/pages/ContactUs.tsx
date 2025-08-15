import React from "react";
import { useForm, ValidationError } from '@formspree/react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Phone, Mail, MessageSquare, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ContactUs = () => {
  const [state, handleSubmit] = useForm("myzjqlon");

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
                Ready to experience the cleanest home of your life? Tidy Star Cleaning is here to help make it happen with our professional Sydney cleaning services.
              </p>
              <div className="flex items-center justify-center gap-3 text-2xl">
                <div className="flex items-center gap-3 bg-primary/10 rounded-full px-6 py-3">
                  <Phone className="h-6 w-6 text-primary" />
                  <a 
                    href="tel:0423637500" 
                    className="font-bold text-primary hover:text-primary/80 transition-colors"
                  >
                    0423 637 500
                  </a>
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
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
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
                        <a 
                          href="tel:0423637500" 
                          className="text-foreground font-medium hover:text-primary transition-colors"
                        >
                          0423 637 500
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <span className="text-foreground font-medium">contact@tidystarcleaning.com.au</span>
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
                  {state.succeeded ? (
                    <div className="text-center py-8">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-semibold text-green-700 mb-2">Thank you!</h3>
                      <p className="text-muted-foreground">Your message has been sent successfully. We'll get back to you soon!</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name" className="text-sm font-medium text-foreground">Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20"
                            placeholder="Your full name"
                          />
                          <ValidationError 
                            prefix="Name" 
                            field="name"
                            errors={state.errors}
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20"
                            placeholder="0423 637 500"
                          />
                          <ValidationError 
                            prefix="Phone" 
                            field="phone"
                            errors={state.errors}
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20"
                          placeholder="your.email@example.com"
                        />
                        <ValidationError 
                          prefix="Email" 
                          field="email"
                          errors={state.errors}
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message" className="text-sm font-medium text-foreground">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          className="mt-1 bg-background/50 border-input focus:border-primary focus:ring-primary/20 min-h-[120px] resize-none"
                          placeholder="Tell us about your cleaning needs or any questions you have..."
                        />
                        <ValidationError 
                          prefix="Message" 
                          field="message"
                          errors={state.errors}
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <Button 
                        type="submit" 
                        disabled={state.submitting}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
                      >
                        <Mail className="mr-2 h-5 w-5" />
                        {state.submitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  )}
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
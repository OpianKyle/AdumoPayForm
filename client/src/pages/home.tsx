import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, TrendingUp, Shield, Award, Lock, CreditCard } from "lucide-react";
import { SiVisa, SiMastercard } from "react-icons/si";
import type { Product } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const getIcon = (iconName: string) => {
    const icons: Record<string, typeof TrendingUp> = {
      trending: TrendingUp,
      shield: Shield,
      award: Award,
    };
    return icons[iconName] || TrendingUp;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">FinPay</h1>
                <p className="text-xs text-muted-foreground">Secure Subscriptions</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground hidden sm:inline">Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <section className="text-center space-y-4">
          <Badge variant="secondary" className="mb-2" data-testid="badge-secure">
            <Lock className="w-3 h-3 mr-1" />
            Secure Payment Gateway
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Secure Subscription Management
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Subscribe to premium financial products with flexible payment options.
            All transactions are secured by Adumo Online with 3D Secure protection.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <SiVisa className="w-8 h-5 text-muted-foreground" />
              <SiMastercard className="w-8 h-5 text-muted-foreground" />
            </div>
            <div className="h-6 w-px bg-border"></div>
            <p className="text-sm text-muted-foreground">3D Secure Enabled</p>
          </div>
        </section>

        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground">
              Choose Your Plan
            </h3>
            <p className="text-muted-foreground">
              Select the financial product that best suits your needs
            </p>
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse" data-testid={`skeleton-product-${i}`}>
                  <CardHeader className="space-y-4">
                    <div className="w-12 h-12 bg-muted rounded-md"></div>
                    <div className="space-y-2">
                      <div className="h-6 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-full"></div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="h-10 bg-muted rounded"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded"></div>
                      <div className="h-4 bg-muted rounded"></div>
                      <div className="h-4 bg-muted rounded"></div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <div className="h-10 bg-muted rounded w-full"></div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products?.map((product) => {
                const Icon = getIcon(product.icon);
                const isRecommended = product.recommended === "true";
                
                return (
                  <Card 
                    key={product.id} 
                    className="relative hover-elevate transition-all duration-150 border-card-border"
                    data-testid={`card-product-${product.id}`}
                  >
                    {isRecommended && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-chart-2 text-white shadow-md" data-testid="badge-recommended">
                          Recommended
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="space-y-4 pb-6">
                      <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl" data-testid={`text-product-name-${product.id}`}>
                          {product.name}
                        </CardTitle>
                        <CardDescription className="mt-2 leading-relaxed">
                          {product.description}
                        </CardDescription>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl md:text-4xl font-bold tabular-nums text-foreground" data-testid={`text-price-${product.id}`}>
                            R{parseFloat(product.price).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          per billing period
                        </p>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-medium text-foreground">Features included:</p>
                        {product.features.map((feature, idx) => (
                          <div 
                            key={idx} 
                            className="flex items-start gap-2"
                            data-testid={`text-feature-${product.id}-${idx}`}
                          >
                            <Check className="w-4 h-4 text-chart-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground leading-relaxed">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter>
                      <Button 
                        className="w-full" 
                        size="lg"
                        onClick={() => setLocation(`/subscribe?product=${product.id}`)}
                        data-testid={`button-subscribe-${product.id}`}
                      >
                        Subscribe Now
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        <section className="border-t pt-12">
          <div className="grid gap-8 md:grid-cols-3 text-center">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground">Bank-Level Security</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All transactions encrypted with 128-bit SSL and 3D Secure authentication
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground">Fraud Protection</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Advanced fraud detection keeps your payment information safe
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground">Trusted Platform</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Powered by Adumo Online, South Africa's leading payment gateway
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2025 FinPay. Secured by Adumo Online.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-support">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

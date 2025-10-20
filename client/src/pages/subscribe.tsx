import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerInfoSchema, type CustomerInfo, frequencyOptions } from "@shared/schema";
import type { Product } from "@shared/schema";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Lock, Shield, CreditCard, Loader2, AlertCircle } from "lucide-react";
import { SiVisa, SiMastercard } from "react-icons/si";
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Subscribe() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1]);
  const productId = searchParams.get("product");
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const { data: products, isLoading: isLoadingProducts } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const product = products?.find((p) => p.id === productId);

  const form = useForm<CustomerInfo>({
    resolver: zodResolver(customerInfoSchema),
    defaultValues: {
      productId: productId || "",
      frequency: "MONTHLY",
      collectionDay: "1",
      startDate: "",
      endDate: "",
      customerName: "",
      email: "",
      contactNumber: "",
      mobileNumber: "",
      accountNumber: "",
    },
  });

  const frequency = form.watch("frequency");

  useEffect(() => {
    if (!productId) {
      setLocation("/");
    }
  }, [productId, setLocation]);

  const initializePayment = useMutation({
    mutationFn: async (data: CustomerInfo) => {
      const response = await apiRequest("POST", "/api/initialize-payment", data);
      return response;
    },
    onSuccess: (data) => {
      if (data.formHtml && formRef.current) {
        const container = document.createElement("div");
        container.innerHTML = data.formHtml;
        const form = container.querySelector("form");
        
        if (form) {
          document.body.appendChild(form);
          form.submit();
        }
      }
    },
    onError: (error: any) => {
      console.error("Payment initialization failed:", error);
      setIsSubmitting(false);
      
      toast({
        title: "Payment Initialization Failed",
        description: error?.message || "Unable to process your payment request. Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: CustomerInfo) => {
    setIsSubmitting(true);
    initializePayment.mutate(data);
  };

  const getCollectionDayLabel = () => {
    if (frequency === "WEEKLY") return "Day of Week";
    if (frequency === "DAILY") return "Every N Days";
    return "Day of Month";
  };

  const getCollectionDayOptions = () => {
    if (frequency === "WEEKLY") {
      return [
        { value: "1", label: "Monday" },
        { value: "2", label: "Tuesday" },
        { value: "3", label: "Wednesday" },
        { value: "4", label: "Thursday" },
        { value: "5", label: "Friday" },
        { value: "6", label: "Saturday" },
        { value: "7", label: "Sunday" },
      ];
    }
    if (frequency === "DAILY") {
      return Array.from({ length: 30 }, (_, i) => ({
        value: String(i + 1),
        label: `Every ${i + 1} day${i > 0 ? "s" : ""}`,
      }));
    }
    return Array.from({ length: 28 }, (_, i) => ({
      value: String(i + 1),
      label: `${i + 1}${i === 0 ? "st" : i === 1 ? "nd" : i === 2 ? "rd" : "th"}`,
    }));
  };

  if (isLoadingProducts) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" data-testid="loader-product" />
          <p className="text-muted-foreground">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto" data-testid="icon-product-not-found" />
            <div>
              <h2 className="text-xl font-semibold mb-2">Product Not Found</h2>
              <p className="text-muted-foreground">The selected product could not be found.</p>
            </div>
            <Button onClick={() => setLocation("/")} data-testid="button-back-home">
              Return to Products
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="gap-2"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </Button>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground hidden sm:inline">Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Complete Your Subscription
              </h1>
              <p className="text-muted-foreground">
                Fill in your details to set up your secure recurring payment
              </p>
            </div>

            {initializePayment.isError && (
              <Card className="border-destructive/50 bg-destructive/5">
                <CardContent className="pt-6">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-destructive">Payment initialization failed</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {(initializePayment.error as any)?.message || "Please check your information and try again."}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Subscription Details
                    </CardTitle>
                    <CardDescription>
                      Configure your billing frequency and collection preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="frequency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Billing Frequency</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-frequency">
                                <SelectValue placeholder="Select frequency" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {frequencyOptions.map((option) => (
                                <SelectItem 
                                  key={option.value} 
                                  value={option.value}
                                  data-testid={`select-item-frequency-${option.value.toLowerCase()}`}
                                >
                                  <div>
                                    <div className="font-medium">{option.label}</div>
                                    <div className="text-xs text-muted-foreground">{option.description}</div>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            How often you will be charged
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="collectionDay"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{getCollectionDayLabel()}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-collection-day">
                                  <SelectValue placeholder="Select day" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {getCollectionDayOptions().map((option) => (
                                  <SelectItem 
                                    key={option.value} 
                                    value={option.value}
                                    data-testid={`select-item-day-${option.value}`}
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Date</FormLabel>
                            <FormControl>
                              <Input 
                                type="date" 
                                {...field} 
                                min={new Date().toISOString().split("T")[0]}
                                data-testid="input-start-date"
                              />
                            </FormControl>
                            <FormDescription>
                              When to start charging
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="endDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>End Date (Optional)</FormLabel>
                          <FormControl>
                            <Input 
                              type="date" 
                              {...field} 
                              min={form.watch("startDate")}
                              data-testid="input-end-date"
                            />
                          </FormControl>
                          <FormDescription>
                            Leave blank for ongoing subscription
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Customer Information
                    </CardTitle>
                    <CardDescription>
                      Your details are encrypted and secure
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="John Doe" 
                              {...field} 
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="john@example.com" 
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormDescription>
                            Transaction confirmations will be sent here
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="contactNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Number</FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder="+27211239876" 
                                {...field}
                                data-testid="input-contact"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="mobileNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mobile Number</FormLabel>
                            <FormControl>
                              <Input 
                                type="tel" 
                                placeholder="+27871239876" 
                                {...field}
                                data-testid="input-mobile"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="accountNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Account Number (Optional)</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="ACC_123456" 
                              {...field}
                              data-testid="input-account"
                            />
                          </FormControl>
                          <FormDescription>
                            Your internal account reference
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span>Secured by Adumo Online</span>
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="px-8"
                    disabled={isSubmitting}
                    data-testid="button-proceed-payment"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Proceed to Payment
                        <CreditCard className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Selected Product</p>
                    <p className="text-lg font-semibold text-foreground mt-1" data-testid="text-summary-product">
                      {product.name}
                    </p>
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Amount</span>
                      <span className="font-semibold tabular-nums" data-testid="text-summary-amount">
                        R{parseFloat(product.price).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Frequency</span>
                      <span className="font-medium" data-testid="text-summary-frequency">
                        {frequencyOptions.find((f) => f.value === frequency)?.label}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-medium text-foreground">Recurring Total</span>
                      <span className="text-2xl font-bold tabular-nums text-foreground">
                        R{parseFloat(product.price).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      per billing period
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      <Lock className="w-3 h-3 mr-1" />
                      3D Secure
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      SSL Encrypted
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <SiVisa className="w-8 h-5 text-muted-foreground" />
                    <SiMastercard className="w-8 h-5 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Your payment is secured with bank-level encryption and fraud protection
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <form ref={formRef} style={{ display: "none" }} />
    </div>
  );
}

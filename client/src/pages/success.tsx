import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Home, Mail, Calendar } from "lucide-react";
import { useEffect, useState } from "react";

export default function Success() {
  const [location] = useLocation();
  const [, navigate] = useLocation();
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.split("?")[1]);
    const details = {
      reference: searchParams.get("reference") || "N/A",
      amount: searchParams.get("amount") || "0.00",
      product: searchParams.get("product") || "Subscription",
      email: searchParams.get("email") || "",
    };
    setPaymentDetails(details);
  }, [location]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full border-card-border">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="mx-auto w-20 h-20 rounded-full bg-chart-2/10 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-chart-2" data-testid="icon-success" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl md:text-4xl">Subscription Successful!</CardTitle>
            <CardDescription className="text-base">
              Your payment has been processed and your subscription is now active
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-muted/50 rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-muted-foreground">Transaction Reference</span>
              <Badge variant="secondary" className="font-mono text-xs" data-testid="text-reference">
                {paymentDetails?.reference}
              </Badge>
            </div>

            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-sm text-muted-foreground">Product</span>
              <span className="font-semibold" data-testid="text-product">
                {paymentDetails?.product}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="text-2xl font-bold tabular-nums text-foreground" data-testid="text-amount">
                R{parseFloat(paymentDetails?.amount || "0").toFixed(2)}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Confirmation Email Sent</p>
                <p className="text-sm text-muted-foreground mt-1">
                  A detailed receipt has been sent to {paymentDetails?.email || "your email address"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Automatic Billing Active</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your subscription will automatically renew on the scheduled billing date
                </p>
              </div>
            </div>
          </div>

          <div className="bg-chart-2/5 border border-chart-2/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-medium">
              Thank you for subscribing!
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              If you have any questions about your subscription, please contact our support team.
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => navigate("/")} 
            className="w-full sm:w-auto"
            data-testid="button-home"
          >
            <Home className="w-4 h-4 mr-2" />
            Return to Home
          </Button>
          <Button 
            variant="outline" 
            onClick={() => window.print()}
            className="w-full sm:w-auto"
            data-testid="button-print"
          >
            Print Receipt
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

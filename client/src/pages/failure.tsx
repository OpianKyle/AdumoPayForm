import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { XCircle, Home, RefreshCw, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function Failure() {
  const [location] = useLocation();
  const [, navigate] = useLocation();
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.split("?")[1]);
    const details = {
      reference: searchParams.get("reference") || "N/A",
      error: searchParams.get("error") || "Payment was declined or cancelled",
      reason: searchParams.get("reason") || "Unknown error",
    };
    setPaymentDetails(details);
  }, [location]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full border-card-border">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="mx-auto w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
            <XCircle className="w-12 h-12 text-destructive" data-testid="icon-failure" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl md:text-4xl">Payment Failed</CardTitle>
            <CardDescription className="text-base">
              We were unable to process your subscription payment
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-start pb-3 border-b border-destructive/20">
              <span className="text-sm text-muted-foreground">Transaction Reference</span>
              <Badge variant="outline" className="font-mono text-xs border-destructive/20" data-testid="text-reference">
                {paymentDetails?.reference}
              </Badge>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-2">Error Details:</p>
              <p className="text-sm text-muted-foreground" data-testid="text-error">
                {paymentDetails?.error}
              </p>
              {paymentDetails?.reason !== "Unknown error" && (
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-reason">
                  Reason: {paymentDetails?.reason}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-medium text-foreground">Common reasons for payment failure:</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                <span>Insufficient funds in your account</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                <span>Incorrect card details or expired card</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                <span>3D Secure authentication was not completed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                <span>Transaction was declined by your bank</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-0.5">•</span>
                <span>Payment was cancelled by you</span>
              </li>
            </ul>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Need Help?</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Contact our support team at support@finpay.com or call +27 11 123 4567
                </p>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => navigate("/")} 
            className="w-full sm:w-auto"
            data-testid="button-try-again"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="w-full sm:w-auto"
            data-testid="button-home"
          >
            <Home className="w-4 h-4 mr-2" />
            Return to Home
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

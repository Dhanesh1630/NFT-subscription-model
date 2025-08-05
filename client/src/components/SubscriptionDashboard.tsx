import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, Crown, RefreshCw, Gift, ChevronRight } from "lucide-react";
import { SubscriptionTier } from "./SubscriptionCard";

interface UserSubscription extends SubscriptionTier {
  tokenId: string;
  mintDate: Date;
  expiryDate: Date;
  daysRemaining: number;
  isActive: boolean;
}

interface SubscriptionDashboardProps {
  subscriptions: UserSubscription[];
  onRenew: (subscription: UserSubscription) => void;
  onRedeem: (benefit: string) => void;
}

export const SubscriptionDashboard = ({ subscriptions, onRenew, onRedeem }: SubscriptionDashboardProps) => {
  const activeBenefits = [
    "Premium Content Library Access",
    "Weekly Exclusive Webinar",
    "Priority Customer Support",
    "Monthly NFT Drop Whitelist",
    "Community VIP Channel"
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Your Subscriptions</h2>
        <p className="text-muted-foreground">Manage your NFT subscriptions and redeem benefits</p>
      </div>

      {subscriptions.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Crown className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Active Subscriptions</h3>
            <p className="text-muted-foreground mb-4">
              Mint your first subscription NFT to access premium benefits
            </p>
            <Button>Browse Subscriptions</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Subscriptions */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Active Subscriptions</h3>
            {subscriptions
              .filter(sub => sub.isActive)
              .map((subscription) => (
                <Card key={subscription.tokenId} className="border-primary/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br ${subscription.color}`}>
                          {subscription.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{subscription.name} Tier</CardTitle>
                          <CardDescription>Token #{subscription.tokenId}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={subscription.daysRemaining > 7 ? "default" : "destructive"}>
                        {subscription.daysRemaining}d left
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Time Remaining</span>
                        <span>{subscription.daysRemaining}/{subscription.duration} days</span>
                      </div>
                      <Progress 
                        value={(subscription.daysRemaining / subscription.duration) * 100} 
                        className="h-2"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>Expires: {subscription.expiryDate.toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <Button 
                      onClick={() => onRenew(subscription)}
                      variant="outline" 
                      size="sm"
                      className="w-full"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Renew Subscription
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>

          {/* Available Benefits */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Available Benefits</h3>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Gift className="w-5 h-5 text-primary" />
                  <span>Claimable Rewards</span>
                </CardTitle>
                <CardDescription>
                  Benefits available with your current subscriptions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="text-sm font-medium">{benefit}</span>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => onRedeem(benefit)}
                      className="text-primary hover:text-primary-foreground hover:bg-primary"
                    >
                      Redeem
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Subscription Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-primary">{subscriptions.length}</div>
                    <div className="text-sm text-muted-foreground">Total NFTs</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {subscriptions.filter(s => s.isActive).length}
                    </div>
                    <div className="text-sm text-muted-foreground">Active</div>
                  </div>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">
                    {subscriptions.reduce((sum, sub) => sum + sub.price, 0)} APT
                  </div>
                  <div className="text-sm text-muted-foreground">Total Value</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};
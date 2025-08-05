import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SubscriptionCard, subscriptionTiers, SubscriptionTier } from "@/components/SubscriptionCard";
import { SubscriptionDashboard } from "@/components/SubscriptionDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface UserSubscription extends SubscriptionTier {
  tokenId: string;
  mintDate: Date;
  expiryDate: Date;
  daysRemaining: number;
  isActive: boolean;
}

const Index = () => {
  const { toast } = useToast();
  const [userSubscriptions, setUserSubscriptions] = useState<UserSubscription[]>([
    {
      ...subscriptionTiers[2], // Gold tier
      tokenId: "APT-SUB-001",
      mintDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      expiryDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
      daysRemaining: 25,
      isActive: true
    }
  ]);

  const handleMintSubscription = (tier: SubscriptionTier) => {
    // Simulate minting process
    const newSubscription: UserSubscription = {
      ...tier,
      tokenId: `APT-SUB-${String(userSubscriptions.length + 1).padStart(3, '0')}`,
      mintDate: new Date(),
      expiryDate: new Date(Date.now() + tier.duration * 24 * 60 * 60 * 1000),
      daysRemaining: tier.duration,
      isActive: true
    };

    setUserSubscriptions(prev => [...prev, newSubscription]);
    
    toast({
      title: "Subscription NFT Minted! 🎉",
      description: `Your ${tier.name} subscription NFT has been successfully minted. Token ID: ${newSubscription.tokenId}`,
    });
  };

  const handleRenewSubscription = (subscription: UserSubscription) => {
    setUserSubscriptions(prev => 
      prev.map(sub => 
        sub.tokenId === subscription.tokenId 
          ? {
              ...sub,
              expiryDate: new Date(Date.now() + subscription.duration * 24 * 60 * 60 * 1000),
              daysRemaining: subscription.duration,
              isActive: true
            }
          : sub
      )
    );
    
    toast({
      title: "Subscription Renewed! ✨",
      description: `Your ${subscription.name} subscription has been renewed for another ${subscription.duration} days.`,
    });
  };

  const handleRedeemBenefit = (benefit: string) => {
    toast({
      title: "Benefit Redeemed! 🎁",
      description: `You have successfully redeemed: ${benefit}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        
        <section className="container mx-auto px-4 py-16">
          <Tabs defaultValue="marketplace" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="dashboard">My Dashboard</TabsTrigger>
            </TabsList>
            
            <TabsContent value="marketplace" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Choose Your Subscription Tier</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Select the perfect subscription tier for your needs. Each NFT grants you access to exclusive 
                  content and benefits for the specified duration.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {subscriptionTiers.map((tier) => (
                  <SubscriptionCard
                    key={tier.id}
                    tier={tier}
                    onMint={handleMintSubscription}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="dashboard">
              <SubscriptionDashboard
                subscriptions={userSubscriptions}
                onRenew={handleRenewSubscription}
                onRedeem={handleRedeemBenefit}
              />
            </TabsContent>
          </Tabs>
        </section>
        
        {/* Smart Contract Info Section */}
        <section className="bg-card border-t border-border py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Built on Aptos Move</h2>
              <p className="text-muted-foreground mb-8">
                Our smart contracts are written in Move language and deployed on Aptos Devnet. 
                Experience fast, secure, and cost-effective NFT subscriptions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold mb-2">Contract Address</h3>
                  <code className="text-sm text-primary break-all">
                    0x1234567890abcdef1234567890abcdef12345678
                  </code>
                </div>
                <div className="p-6 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold mb-2">Network</h3>
                  <span className="text-sm">Aptos Devnet</span>
                </div>
                <div className="p-6 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold mb-2">Token Standard</h3>
                  <span className="text-sm">Aptos Token v2</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 Aptos Subscriptions. Built for the decentralized future.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
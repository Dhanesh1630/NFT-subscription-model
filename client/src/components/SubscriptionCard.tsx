import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Star, Shield, Diamond } from "lucide-react";

export interface SubscriptionTier {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  color: string;
  icon: React.ReactNode;
  benefits: string[];
  popular?: boolean;
}

interface SubscriptionCardProps {
  tier: SubscriptionTier;
  onMint: (tier: SubscriptionTier) => void;
}

export const SubscriptionCard = ({ tier, onMint }: SubscriptionCardProps) => {
  const getCardClass = () => {
    const baseClass = "relative overflow-hidden transition-all duration-300 hover:scale-105 group";
    const borderClass = tier.popular 
      ? "border-primary/50 shadow-lg shadow-primary/20" 
      : "border-border hover:border-primary/30";
    
    return `${baseClass} ${borderClass}`;
  };

  const getButtonClass = () => {
    switch (tier.id) {
      case 'bronze':
        return "bg-tier-bronze hover:bg-tier-bronze/90 text-black";
      case 'silver':
        return "bg-tier-silver hover:bg-tier-silver/90 text-black";
      case 'gold':
        return "bg-tier-gold hover:bg-tier-gold/90 text-black";
      case 'platinum':
        return "bg-tier-platinum hover:bg-tier-platinum/90 text-black";
      default:
        return "bg-primary hover:bg-primary/90";
    }
  };

  return (
    <Card className={getCardClass()}>
      {tier.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <Badge className="bg-primary text-primary-foreground px-4 py-1">
            Most Popular
          </Badge>
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <CardHeader className="text-center relative z-10">
        <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 bg-gradient-to-br ${tier.color}`}>
          {tier.icon}
        </div>
        <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {tier.description}
        </CardDescription>
        <div className="text-3xl font-bold mt-4">
          {tier.price} <span className="text-lg font-normal text-muted-foreground">APT</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {tier.duration} days access
        </p>
      </CardHeader>

      <CardContent className="space-y-3">
        {tier.benefits.map((benefit, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
            <span className="text-sm">{benefit}</span>
          </div>
        ))}
      </CardContent>

      <CardFooter>
        <Button 
          className={`w-full ${getButtonClass()}`}
          onClick={() => onMint(tier)}
        >
          Mint Subscription NFT
        </Button>
      </CardFooter>
    </Card>
  );
};

export const subscriptionTiers: SubscriptionTier[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    description: 'Perfect for beginners',
    price: 5,
    duration: 30,
    color: 'from-tier-bronze to-yellow-600',
    icon: <Shield className="w-8 h-8 text-white" />,
    benefits: [
      'Access to basic content',
      'Community forum access',
      'Monthly newsletter',
      'Basic support'
    ]
  },
  {
    id: 'silver',
    name: 'Silver',
    description: 'Great for regular users',
    price: 15,
    duration: 30,
    color: 'from-tier-silver to-gray-300',
    icon: <Star className="w-8 h-8 text-gray-800" />,
    benefits: [
      'All Bronze benefits',
      'Premium content access',
      'Weekly webinars',
      'Priority support',
      'Exclusive tutorials'
    ]
  },
  {
    id: 'gold',
    name: 'Gold',
    description: 'For power users',
    price: 30,
    duration: 30,
    color: 'from-tier-gold to-yellow-400',
    icon: <Crown className="w-8 h-8 text-white" />,
    benefits: [
      'All Silver benefits',
      'VIP content library',
      'One-on-one mentoring',
      '24/7 support',
      'Early access to features',
      'Monthly exclusive NFT drops'
    ],
    popular: true
  },
  {
    id: 'platinum',
    name: 'Platinum',
    description: 'Ultimate experience',
    price: 50,
    duration: 30,
    color: 'from-tier-platinum to-purple-300',
    icon: <Diamond className="w-8 h-8 text-purple-800" />,
    benefits: [
      'All Gold benefits',
      'Lifetime access guarantee',
      'Custom content requests',
      'Direct creator access',
      'Revenue sharing program',
      'Exclusive events & meetups',
      'Personal brand partnership'
    ]
  }
];
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { type User, type UseCouponRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UserCardProps {
  user: User;
  onCouponUsed: () => void;
  hasLowCoupons: boolean;
  hasNoCoupons: boolean;
}

export default function UserCard({ user, onCouponUsed, hasLowCoupons, hasNoCoupons }: UserCardProps) {
  const { toast } = useToast();

  const useCouponMutation = useMutation({
    mutationFn: async (request: UseCouponRequest) => {
      const response = await apiRequest("POST", "/api/coupons/use", request);
      return response.json();
    },
    onSuccess: (_, variables) => {
      onCouponUsed();
      toast({
        title: "Kupong använd",
        description: `${variables.type === 'lunch' ? 'Lunch' : 'Kaffe'}kupong har använts för ${user.name}.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Fel",
        description: error.message || "Kunde inte använda kupongen. Försök igen.",
        variant: "destructive",
      });
    },
  });

  const handleUseCoupon = (type: "lunch" | "coffee") => {
    if (user[type] <= 0) {
      toast({
        title: "Inga kuponger kvar",
        description: `${user.name} har inga ${type === 'lunch' ? 'lunch' : 'kaffe'}kuponger kvar.`,
        variant: "destructive",
      });
      return;
    }

    useCouponMutation.mutate({ id: user.id, type });
  };

  const renderCoupons = (count: number, total: number = 10) => {
    const used = total - count;
    return (
      <div className="flex items-center space-x-1">
        <span className="text-lg">
          {"✅".repeat(count)}
        </span>
        {used > 0 && (
          <span className="text-lg opacity-30">
            {"⬜".repeat(used)}
          </span>
        )}
      </div>
    );
  };

  return (
    <div 
      data-testid={`user-card-${user.id}`}
      className={cn(
        "bg-card rounded-lg border p-6 mb-4 shadow-sm hover:shadow-md transition-shadow",
        hasLowCoupons && !hasNoCoupons && "border-destructive/20",
        hasNoCoupons && "opacity-75"
      )}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 
              data-testid={`text-user-name-${user.id}`}
              className={cn(
                "text-lg font-semibold",
                hasNoCoupons ? "text-muted-foreground" : "text-foreground"
              )}
            >
              {user.name}
            </h3>
            <div className="flex items-center space-x-2">
              {hasLowCoupons && !hasNoCoupons && (
                <span className="text-xs bg-destructive/10 text-destructive px-2 py-1 rounded-full">
                  Låga kuponger
                </span>
              )}
              {hasNoCoupons && (
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                  Slut på kuponger
                </span>
              )}
              <span className="text-sm text-muted-foreground">
                ID: {user.id.slice(0, 8)}
              </span>
            </div>
          </div>
          
          <div className="space-y-3">
            {/* Lunch Coupons */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className={cn(
                  "text-sm font-medium flex items-center",
                  hasNoCoupons ? "text-muted-foreground" : "text-foreground"
                )}>
                  🍽️ Lunchkuponger
                </span>
                <span 
                  data-testid={`text-lunch-count-${user.id}`}
                  className={cn(
                    "text-sm",
                    user.lunch <= 2 ? "text-destructive font-medium" : "text-muted-foreground"
                  )}
                >
                  {user.lunch}/10
                </span>
              </div>
              {renderCoupons(user.lunch)}
            </div>
            
            {/* Coffee Coupons */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className={cn(
                  "text-sm font-medium flex items-center",
                  hasNoCoupons ? "text-muted-foreground" : "text-foreground"
                )}>
                  ☕ Kaffe/Te
                </span>
                <span 
                  data-testid={`text-coffee-count-${user.id}`}
                  className={cn(
                    "text-sm",
                    user.coffee <= 2 ? "text-destructive font-medium" : "text-muted-foreground"
                  )}
                >
                  {user.coffee}/10
                </span>
              </div>
              {renderCoupons(user.coffee)}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 mt-4 lg:mt-0 lg:ml-6 min-w-[200px]">
          <Button
            data-testid={`button-use-lunch-${user.id}`}
            onClick={() => handleUseCoupon("lunch")}
            disabled={user.lunch === 0 || useCouponMutation.isPending}
            className="w-full"
            variant={user.lunch === 0 ? "secondary" : "default"}
          >
            {user.lunch === 0 ? "Inga lunchkuponger" : "Använd Lunchkupong"}
          </Button>
          <Button
            data-testid={`button-use-coffee-${user.id}`}
            onClick={() => handleUseCoupon("coffee")}
            disabled={user.coffee === 0 || useCouponMutation.isPending}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            variant={user.coffee === 0 ? "secondary" : "default"}
          >
            {user.coffee === 0 ? "Inga kaffekuponger" : "Använd Kaffekupong"}
          </Button>
        </div>
      </div>
    </div>
  );
}

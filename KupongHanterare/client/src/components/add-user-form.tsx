import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { insertUserSchema, type InsertUser } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AddUserFormProps {
  onUserAdded: () => void;
}

export default function AddUserForm({ onUserAdded }: AddUserFormProps) {
  const [name, setName] = useState("");
  const { toast } = useToast();

  const createUserMutation = useMutation({
    mutationFn: async (userData: InsertUser) => {
      const response = await apiRequest("POST", "/api/users", userData);
      return response.json();
    },
    onSuccess: () => {
      setName("");
      onUserAdded();
      toast({
        title: "Användare tillagd",
        description: "Den nya användaren har lagts till med 10 lunch- och kaffekuponger.",
      });
    },
    onError: () => {
      toast({
        title: "Fel",
        description: "Kunde inte lägga till användaren. Försök igen.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    if (!trimmedName) {
      toast({
        title: "Fel",
        description: "Vänligen ange ett namn.",
        variant: "destructive",
      });
      return;
    }

    try {
      const userData = insertUserSchema.parse({ name: trimmedName });
      createUserMutation.mutate(userData);
    } catch (error) {
      toast({
        title: "Fel",
        description: "Ogiltigt namn. Försök igen.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-8 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <span className="w-5 h-5 mr-2">👤</span>
        Lägg till ny användare
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <Input
          data-testid="input-user-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ange namn på ny användare..."
          className="flex-1"
          disabled={createUserMutation.isPending}
        />
        <Button
          data-testid="button-add-user"
          type="submit"
          disabled={createUserMutation.isPending}
          className="min-w-[120px]"
        >
          {createUserMutation.isPending ? "Lägger till..." : "Lägg till"}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground mt-2">
        Nya användare får automatiskt 10 lunchkuponger och 10 kaffeköper
      </p>
    </div>
  );
}

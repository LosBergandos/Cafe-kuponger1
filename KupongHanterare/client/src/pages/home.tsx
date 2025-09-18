import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type User } from "@shared/schema";
import Header from "@/components/header";
import AddUserForm from "@/components/add-user-form";
import SearchFilters from "@/components/search-filters";
import UserCard from "@/components/user-card";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "low">("all");

  const { data: users = [], isLoading, refetch } = useQuery<User[]>({
    queryKey: ["/api/users"],
  });

  const { data: stats } = useQuery<{ totalUsers: number; totalCoupons: number }>({
    queryKey: ["/api/stats"],
  });

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || 
      (filter === "low" && (user.lunch <= 2 || user.coffee <= 2));
    return matchesSearch && matchesFilter;
  });

  const hasLowCoupons = (user: User) => user.lunch <= 2 || user.coffee <= 2;
  const hasNoCoupons = (user: User) => user.lunch === 0 && user.coffee === 0;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header stats={stats} />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <AddUserForm onUserAdded={refetch} />
        
        <SearchFilters 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filter={filter}
          onFilterChange={setFilter}
        />

        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg border border-border p-6 animate-pulse">
                <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full"></div>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredUsers.length > 0 ? (
          <div data-testid="user-list" className="space-y-4">
            {filteredUsers.map((user) => (
              <UserCard 
                key={user.id} 
                user={user} 
                onCouponUsed={refetch}
                hasLowCoupons={hasLowCoupons(user)}
                hasNoCoupons={hasNoCoupons(user)}
              />
            ))}
          </div>
        ) : (
          <div data-testid="empty-state" className="text-center py-12">
            <div className="text-6xl mb-4">☕</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Inga användare hittades
            </h3>
            <p className="text-muted-foreground">
              Prova att söka efter något annat eller lägg till en ny användare.
            </p>
          </div>
        )}
      </main>

      <footer className="bg-card border-t border-border mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div className="flex items-center space-x-2 mb-2 md:mb-0">
              <span>☕ Cafékuponger System</span>
              <span>•</span>
              <span>Version 1.0.0</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Utvecklad för skolkafét</span>
              <span>•</span>
              <span>{new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

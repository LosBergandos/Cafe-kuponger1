import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface SearchFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filter: "all" | "low";
  onFilterChange: (filter: "all" | "low") => void;
}

export default function SearchFilters({ 
  searchQuery, 
  onSearchChange, 
  filter, 
  onFilterChange 
}: SearchFiltersProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6 shadow-sm">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Label htmlFor="searchInput" className="block text-sm font-medium mb-2">
            🔍 Sök användare
          </Label>
          <Input
            data-testid="input-search-users"
            id="searchInput"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Sök efter namn..."
            className="w-full"
          />
        </div>
        <div className="flex flex-col justify-end">
          <div className="flex gap-2">
            <Button
              data-testid="button-filter-all"
              variant={filter === "all" ? "default" : "secondary"}
              onClick={() => onFilterChange("all")}
              size="sm"
            >
              Alla
            </Button>
            <Button
              data-testid="button-filter-low"
              variant={filter === "low" ? "default" : "secondary"}
              onClick={() => onFilterChange("low")}
              size="sm"
            >
              Låga kuponger
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

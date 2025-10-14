'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

import Spinner from '@/components/ui/Spinner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Entity } from '@/lib/types';

interface FilterDropdownProps {
  label: string;
  options: Entity[];
  selected: Entity[];
  onChange: (values: Entity[]) => void;
  onReset: () => void;
  onSearchChange: (val: string) => void;
  isLoading?: boolean;
}

export default function FilterDropdown({
  label,
  options,
  selected,
  onChange,
  onReset,
  onSearchChange,
  isLoading = false,
}: FilterDropdownProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const isSelected = (opt: Entity) => selected.some((s) => s.id === opt.id);

  const toggleOption = (opt: Entity) => {
    if (isSelected(opt)) {
      onChange(selected.filter((s) => s.id !== opt.id));
    } else {
      onChange([...selected, opt]);
    }
  };

  const handleSearch = (val: string) => {
    setSearchTerm(val);
    onSearchChange(val);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-1">
          {label}
          {selected.length > 0 && (
            <span className="text-muted-foreground ml-1 text-xs">
              ({selected.length})
            </span>
          )}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56 space-y-2 p-2" align="end">
        <Input
          placeholder={`Search ${label.toLowerCase()}...`}
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="h-8"
        />

        <div className="max-h-48 overflow-y-auto">
          {isLoading ? (
            <div className="flex justify-center py-3">
              <Spinner />
            </div>
          ) : options.length ? (
            options.map((opt) => (
              <label
                key={opt.id}
                className="hover:bg-accent flex cursor-pointer items-center space-x-2 rounded-md px-2 py-1"
              >
                <Checkbox
                  checked={isSelected(opt)}
                  onCheckedChange={() => toggleOption(opt)}
                />
                <span className="text-sm">{opt.name}</span>
              </label>
            ))
          ) : (
            <p className="text-muted-foreground px-2 py-1 text-sm">
              No results found
            </p>
          )}
        </div>

        <DropdownMenuSeparator />
        <Button variant="ghost" size="sm" className="w-full" onClick={onReset}>
          Reset
        </Button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

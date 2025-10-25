import { useState } from 'react';

import { useDebounce } from '@/lib/hooks/useDebounce';
import { Entity } from '@/lib/types';

type UseFilterDropdownReturn = {
  selected: Entity[];
  setSelected: React.Dispatch<React.SetStateAction<Entity[]>>;
  searchInput: string;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  ids: string[];
  data: Entity[];
  isLoading: boolean;
};

export function useFilterDropdown(
  fetchHook: (params: { search: string }) => {
    data?: { data: Entity[] };
    isLoading: boolean;
  },
): UseFilterDropdownReturn {
  const [selected, setSelected] = useState<Entity[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 400);
  const { data, isLoading } = fetchHook({ search: debouncedSearch });

  return {
    selected,
    setSelected,
    searchInput,
    setSearchInput,
    ids: selected.map((el) => el.id),
    data: data?.data || [],
    isLoading,
  };
}

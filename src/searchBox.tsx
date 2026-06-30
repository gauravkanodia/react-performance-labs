interface SearchBarProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

export function SearchBox({ search, setSearch }: SearchBarProps) {
  console.log("SearchBox rendered");
  return (
    <div>
      <input
        type="text"
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

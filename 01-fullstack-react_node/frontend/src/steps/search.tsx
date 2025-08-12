import React, { useEffect, useState } from "react";
import type { Data } from "../types";
import { searchData } from "../services/search";
import { toast } from "sonner";
import { useDebounce } from "@uidotdev/usehooks";

type SearchProps = {
  initialData: Data[];
};
const DEBOUNCE_DELAY = 300; // milliseconds
export const Search = ({ initialData }: SearchProps) => {
  const [data, setData] = useState<Data[]>(initialData);
  const [searchText, setSearchText] = useState(() => {
    const searchParams = new URLSearchParams(window.location.search);
    return searchParams.get("q") || "";
  });
  const debouncedSearch = useDebounce(searchText, DEBOUNCE_DELAY);
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setSearchText(e.target.value);
  };
  useEffect(() => {
    const newPathName =
      searchText.trim() === ""
        ? window.location.pathname
        : `?q=${encodeURIComponent(debouncedSearch)}`;

    window.history.pushState({}, "", newPathName);
  }, [debouncedSearch]);

  useEffect(() => {
    if (!debouncedSearch) {
      setData(initialData);
      return;
    }
    searchData(debouncedSearch).then(([error, newData]) => {
      if (error) {
        toast.error(`Error: ${error.message}`);
        return;
      }
      setData(newData);
    });
  }, [debouncedSearch, initialData]);
  return (
    <div>
      <h1>Search</h1>
      <form>
        <input
          onChange={handleSearch}
          type="search"
          placeholder="Buscar información..."
          defaultValue={searchText}
        />
      </form>

      <ul>
        {data.map((item, index) => (
          <li key={index}>
            <article>
              {Object.entries(item).map(([key, value]) => (
                <p key={key}>
                  <strong>{key}:</strong> {value}
                </p>
              ))}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
};

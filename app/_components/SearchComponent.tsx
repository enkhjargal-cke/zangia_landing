"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { useState } from "react";

export default function SearchComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  return (
    <div className="relative flex items-center">
      {!isOpen && (
        <Button
          variant="ghost"
          size="icon"
          className="p-2 relative z-10"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Search"
        >
          <Search size={20} />
        </Button>
      )}
      <div
        className={cn("transition-all duration-300 ease-in-out", {
          "w-0 opacity-0": !isOpen,
          "w-50 opacity-100": isOpen,
        })}
      >
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
            size={16}
          />
          {isOpen && (
            <>
              <Input
                type="text"
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-10 pr-4 w-full"
                autoFocus
                onBlur={() => setIsOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    alert("Хайх: " + searchValue);
                    setSearchValue("");
                    setIsOpen(false);
                  }
                }}
              />
              <X
                size={15}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 z-10"
                onMouseDown={() => setIsOpen(false)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

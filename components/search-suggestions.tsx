"use client"

import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Clock } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface SearchSuggestionsProps {
  query: string
  onSelect: (suggestion: string) => void
  isVisible: boolean
}

export function SearchSuggestions({ query, onSelect, isVisible }: SearchSuggestionsProps) {
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    const saved = localStorage.getItem("recent-searches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  const saveSearch = (searchQuery: string) => {
    const updated = [searchQuery, ...recentSearches.filter((s) => s !== searchQuery)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem("recent-searches", JSON.stringify(updated))
  }

  const suggestions = query
    ? products
        .filter(
          (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.brand?.toLowerCase().includes(query.toLowerCase()),
        )
        .slice(0, 5)
        .map((product) => product.name)
    : []

  const handleSuggestionClick = (suggestion: string) => {
    saveSearch(suggestion)
    onSelect(suggestion)
    router.push(`/search?q=${encodeURIComponent(suggestion)}`)
  }

  if (!isVisible || (!query && recentSearches.length === 0)) {
    return null
  }

  return (
    <Card className="absolute top-full left-0 right-0 z-50 mt-1">
      <CardContent className="p-2">
        {query ? (
          <div>
            <div className="text-xs text-muted-foreground px-3 py-2 font-medium">Suggestions</div>
            {suggestions.length > 0 ? (
              suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start text-left h-auto p-3"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <Search className="h-4 w-4 mr-3 text-muted-foreground" />
                  <span className="truncate">{suggestion}</span>
                </Button>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-muted-foreground">No suggestions found</div>
            )}
          </div>
        ) : (
          <div>
            <div className="text-xs text-muted-foreground px-3 py-2 font-medium">Recent Searches</div>
            {recentSearches.map((search, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start text-left h-auto p-3"
                onClick={() => handleSuggestionClick(search)}
              >
                <Clock className="h-4 w-4 mr-3 text-muted-foreground" />
                <span className="truncate">{search}</span>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

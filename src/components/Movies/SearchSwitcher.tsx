import { Film, Search, User } from 'lucide-react'
import React, { useEffect } from 'react'

import { useDebouncedSearch } from '../../hooks/useDebounce.ts'
import { useAppDispatch, useMoviesSearch } from '../../store/hooks.ts'
import { clearSearch, setDebouncedSearchValue, setSearchMode, setSearchValue, type SearchMode } from '../../store/movies/index.ts'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

export const SearchSwitcher: React.FC = () => {
  const dispatch = useAppDispatch()
  const { searchMode, searchValue, debouncedSearchValue, isSearching } = useMoviesSearch()
  const { debouncedValue, isDebouncing } = useDebouncedSearch(searchValue, 500)

  useEffect(() => {
    dispatch(setDebouncedSearchValue(debouncedValue))
  }, [debouncedValue, dispatch])

  const handleModeChange = (mode: SearchMode) => {
    dispatch(setSearchMode(mode))
  }

  const handleSearchChange = (value: string) => {
    dispatch(setSearchValue(value))
  }

  const handleClearSearch = () => {
    dispatch(clearSearch())
  }

  const getSearchPlaceholder = () => {
    switch (searchMode) {
      case 'title':
        return 'Search by movie title...'
      case 'actor':
        return 'Search by actor name...'
      case 'combined':
        return 'Search movies and actors...'
      default:
        return 'Search...'
    }
  }

  const getSearchLabel = () => {
    switch (searchMode) {
      case 'title':
        return 'Search by Movie Title'
      case 'actor':
        return 'Search by Actor Name'
      case 'combined':
        return 'Combined Search'
      default:
        return 'Search'
    }
  }

  const getSearchStatus = () => {
    if (isDebouncing) return 'Typing...'
    if (isSearching && debouncedSearchValue.length >= 2) return 'Searching...'
    if (debouncedSearchValue.length >= 2 && !isSearching) return 'Search complete'
    if (debouncedSearchValue.length === 1) return 'Type at least 2 characters to search'
    return ''
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Search Mode</Label>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant={searchMode === 'title' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('title')}
                className="flex items-center gap-2"
              >
                <Film className="h-4 w-4" />
                Movie Title
              </Button>
              <Button
                type="button"
                variant={searchMode === 'actor' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('actor')}
                className="flex items-center gap-2"
              >
                <User className="h-4 w-4" />
                Actor Name
              </Button>
              <Button
                type="button"
                variant={searchMode === 'combined' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleModeChange('combined')}
                className="flex items-center gap-2"
              >
                <Search className="h-4 w-4" />
                Combined
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="search" className="text-sm font-medium">
              {getSearchLabel()}
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  type="text"
                  placeholder={getSearchPlaceholder()}
                  value={searchValue}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10"
                />
                {getSearchStatus() && (
                  <div className="absolute right-3 top-3 flex items-center">
                    {isDebouncing || (isSearching && debouncedSearchValue.length >= 2) ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    ) : debouncedSearchValue.length >= 2 ? (
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    ) : debouncedSearchValue.length === 1 ? (
                      <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                    ) : null}
                  </div>
                )}
              </div>
              {searchValue && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClearSearch}
                >
                  Clear
                </Button>
              )}
            </div>
            {getSearchStatus() && (
              <p className="text-xs text-gray-500 flex items-center gap-1">
                {getSearchStatus()}
                {debouncedSearchValue.length >= 2 && (
                  <span>for "{debouncedSearchValue}"</span>
                )}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
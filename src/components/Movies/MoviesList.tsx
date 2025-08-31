import { ArrowUpDown, Calendar, Disc } from 'lucide-react'
import React, { useEffect, useState } from 'react'

import { skipToken } from '@reduxjs/toolkit/query'
import {
  useAppDispatch,
  useMoviesPagination,
  useMoviesSearch,
  useMoviesSorting
} from '../../store/hooks.ts'
import {
  setCurrentPage,
  setIsSearching,
  setSorting,
  setTotalItems,
  toggleSortOrder,
  useGetMoviesQuery,
  useSearchMoviesByActorQuery,
  useSearchMoviesByTitleQuery,
  useSearchMoviesQuery
} from '../../store/movies/index.ts'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Pagination } from '../ui/pagination'
import { MovieDetailsModal } from './MovieDetailsModal'

export const MoviesList: React.FC = () => {
  const dispatch = useAppDispatch()
  const { searchMode, debouncedSearchValue, isSearching } = useMoviesSearch()
  const { currentPage, itemsPerPage, totalItems } = useMoviesPagination()
  const { sortBy, sortOrder } = useMoviesSorting()
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)

  const offset = (currentPage - 1) * itemsPerPage

  const shouldSearch = debouncedSearchValue.trim().length >= 2
  
  const queryParams = {
    sort: sortBy,
    order: sortOrder,
    limit: itemsPerPage,
    offset,
  }

  const defaultQuery = useGetMoviesQuery(
    shouldSearch ? undefined : queryParams,
    { skip: !!shouldSearch }
  )

  const actorQuery = useSearchMoviesByActorQuery(
    shouldSearch && searchMode === 'actor' 
      ? { actor: debouncedSearchValue, sort: sortBy, order: sortOrder, limit: itemsPerPage, offset }
      : skipToken,
    { skip: !shouldSearch || searchMode !== 'actor' }
  )

  const titleQuery = useSearchMoviesByTitleQuery(
    shouldSearch && searchMode === 'title'
      ? { title: debouncedSearchValue, sort: sortBy, order: sortOrder, limit: itemsPerPage, offset }
      : skipToken,
    { skip: !shouldSearch || searchMode !== 'title' }
  )

  const combinedQuery = useSearchMoviesQuery(
    shouldSearch && searchMode === 'combined'
      ? { search: debouncedSearchValue, sort: sortBy, order: sortOrder, limit: itemsPerPage, offset }
      : skipToken,
    { skip: !shouldSearch || searchMode !== 'combined' }
  )

  const activeQuery = shouldSearch 
    ? (searchMode === 'actor' ? actorQuery 
       : searchMode === 'title' ? titleQuery 
       : combinedQuery)
    : defaultQuery

  const { data, isLoading, error } = activeQuery

  useEffect(() => {
    if (data?.meta?.total !== undefined) {
      dispatch(setTotalItems(data.meta.total))
    }
  }, [data?.meta?.total, dispatch])

  useEffect(() => {
    if (!isLoading && isSearching && shouldSearch) {
      dispatch(setIsSearching(false))
    }
  }, [isLoading, isSearching, shouldSearch, dispatch])

  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page))
  }

  const handleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      dispatch(toggleSortOrder())
    } else {
      dispatch(setSorting({ sortBy: newSortBy, sortOrder: 'ASC' }))
    }
  }

  const getSortIcon = (column: typeof sortBy) => {
    if (sortBy !== column) return <ArrowUpDown className="h-4 w-4 text-gray-400" />
    return (
      <ArrowUpDown 
        className={`h-4 w-4 ${sortOrder === 'ASC' ? 'rotate-0' : 'rotate-180'}`} 
      />
    )
  }

  const handleMovieClick = (movieId: number) => {
    setSelectedMovieId(movieId)
    setIsDetailsModalOpen(true)
  }

  const handleDetailsModalClose = () => {
    setIsDetailsModalOpen(false)
    setSelectedMovieId(null)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600">Loading movies...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="text-center text-red-600">
            <p>Error loading movies. Please try again.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data?.data?.length) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="text-center text-gray-600">
            <p>
              {shouldSearch 
                ? `No movies found for "${debouncedSearchValue}"` 
                : 'No movies available'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <Disc className="h-5 w-5" />
              Movies ({totalItems} total)
            </CardTitle>
            
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSort('title')}
                className="flex items-center gap-2"
              >
                Title {getSortIcon('title')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSort('year')}
                className="flex items-center gap-2"
              >
                Year {getSortIcon('year')}
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {data.data.map((movie) => (
          <Card 
            key={movie.id} 
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handleMovieClick(movie.id)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg line-clamp-2">{movie.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Disc className="h-4 w-4" />
                  <span>{movie.format}</span>
                </div>
                <div className="text-xs text-gray-500 pt-2">
                  ID: {movie.id}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center pt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      <MovieDetailsModal
        movieId={selectedMovieId}
        open={isDetailsModalOpen}
        onOpenChange={handleDetailsModalClose}
      />
    </div>
  )
}
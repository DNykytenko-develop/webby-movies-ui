import { Calendar, Disc, Edit, Save, Trash2, User, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'

import { useDeleteMovieMutation, useGetMovieByIdQuery, useUpdateMovieMutation } from '@/store/movies/moviesApi.ts'
import { Button } from '../ui/button'
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Input } from '../ui/input'

interface MovieDetailsModalProps {
  movieId: number | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({ 
  movieId, 
  open, 
  onOpenChange 
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editYear, setEditYear] = useState(0)
  const [editFormat, setEditFormat] = useState<'VHS' | 'DVD' | 'Blu-Ray'>('DVD')
  const [deleteMovie, { isLoading: isDeleting }] = useDeleteMovieMutation()
  const [updateMovie, { isLoading: isSaving }] = useUpdateMovieMutation()
  
  const { 
    data: movieData, 
    isLoading, 
    error 
  } = useGetMovieByIdQuery(movieId!, {
    skip: !movieId || !open
  })

  const movie = movieData?.data

  useEffect(() => {
    if (movie) {
      setIsEditing(false)
      setEditTitle('')
      setEditYear(0)
      setEditFormat('DVD')
    }
  }, [movieId])

  const handleClose = () => {
    setShowDeleteConfirm(false)
    setIsEditing(false)
    setEditTitle('')
    setEditYear(0)
    setEditFormat('DVD')
    onOpenChange(false)
  }

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true)
  }

  const handleDeleteConfirm = async () => {
    if (!movieId) return

    try {
      await deleteMovie(movieId).unwrap()
      handleClose()
    } catch (error) {
      console.error('Error deleting movie:', error)
    }
  }

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false)
  }

  const handleEditClick = () => {
    if (movie) {
      setEditTitle(movie.title)
      setEditYear(movie.year)
      setEditFormat(movie.format)
      setIsEditing(true)
    }
  }

  const handleSaveEdit = async () => {
    if (!movie) return

    try {
      let apiFormat = editFormat;
      if (editFormat === 'Blu-Ray') {
        apiFormat = 'Blu-Ray';
      }
      
      await updateMovie({
        id: movie.id,
        data: {
          title: editTitle,
          year: editYear,
          format: apiFormat
        }
      }).unwrap()
      
      setIsEditing(false)
    } catch (error: any) {
      if (error?.data?.error?.fields?.format) {
        alert(`Format error: ${error.data.error.fields.format}. Please try a different format.`)
      } else if (error?.data?.error?.code) {
        alert(`Error: ${error.data.error.code}`)
      } else {
        alert('Failed to update movie. Please try again.')
      }
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
  }

  if (!open || !movieId) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl sm:max-w-full sm:w-full sm:m-4">
        <DialogClose onClick={handleClose} />
        <DialogHeader>
          <DialogTitle className="text-xl font-bold sm:text-lg">
            {isLoading ? 'Loading...' : movie?.title || 'Movie Details'}
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-2 sm:p-4">
          {isLoading && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">Loading movie details...</span>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded sm:px-3 sm:py-2">
              <p>Error loading movie details. Please try again.</p>
            </div>
          )}

          {movie && !showDeleteConfirm && (
            <div className="space-y-6 sm:space-y-4">
              <div>
                {isEditing ? (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Title</label>
                    <Input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="text-2xl font-bold sm:text-xl"
                    />
                  </div>
                ) : null}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-3">
                <div className="space-y-3 sm:space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-gray-500 sm:h-4 sm:w-4" />
                    <span className="font-medium">Release Year:</span>
                    {isEditing ? (
                      <Input
                        type="number"
                        value={editYear}
                        onChange={(e) => setEditYear(Number(e.target.value))}
                        className="w-24 sm:w-20"
                        min="1888"
                        max={new Date().getFullYear() + 10}
                      />
                    ) : (
                      <span>{movie.year}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Disc className="h-5 w-5 text-gray-500 sm:h-4 sm:w-4" />
                    <span className="font-medium">Format:</span>
                    {isEditing ? (
                      <select
                        value={editFormat}
                        onChange={(e) => setEditFormat(e.target.value as 'VHS' | 'DVD' | 'Blu-Ray')}
                        className="px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 sm:px-1 sm:py-0.5 sm:text-sm"
                      >
                        <option value="VHS">VHS</option>
                        <option value="DVD">DVD</option>
                        <option value="Blu-Ray">Blu-Ray</option>
                      </select>
                    ) : (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm sm:px-1.5 sm:py-0.5">
                        {movie.format}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-2">
                  <div className="text-sm text-gray-500 sm:text-xs">
                    <p>Created: {new Date(movie.createdAt).toLocaleDateString()}</p>
                    <p>Updated: {new Date(movie.updatedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 sm:mb-2">
                  <User className="h-5 w-5 text-gray-500 sm:h-4 sm:w-4" />
                  <h3 className="text-lg font-semibold sm:text-base">Cast</h3>
                </div>
                
                {movie.actors && movie.actors.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-2">
                    {movie.actors.map((actor) => (
                      <div 
                        key={actor.id}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors sm:p-2 sm:gap-2"
                      >
                        <User className="h-4 w-4 text-gray-400 flex-shrink-0 sm:h-3 sm:w-3" />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 sm:text-sm">{actor.name}</p>
                          <p className="text-xs text-gray-500">ID: {actor.id}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic sm:text-sm">No actors listed for this movie.</p>
                )}
              </div>

              <div className="flex justify-between pt-4 border-t sm:pt-3 sm:border-t-0">
                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button 
                        variant="outline"
                        onClick={handleCancelEdit}
                        className="flex items-center gap-2 sm:text-sm sm:px-2 sm:py-1.5"
                        disabled={isSaving}
                      >
                        <X className="h-4 w-4 sm:h-3 sm:w-3" />
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleSaveEdit}
                        className="flex items-center gap-2 sm:text-sm sm:px-2 sm:py-1.5"
                        disabled={isSaving}
                      >
                        {isSaving ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white sm:h-3 sm:w-3"></div>
                        ) : (
                          <Save className="h-4 w-4 sm:h-3 sm:w-3" />
                        )}
                        {isSaving ? 'Saving...' : 'Save'}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button 
                        variant="outline"
                        onClick={handleEditClick}
                        className="flex items-center gap-2 sm:text-sm sm:px-2 sm:py-1.5"
                      >
                        <Edit className="h-4 w-4 sm:h-3 sm:w-3" />
                        Edit Movie
                      </Button>
                      
                      <Button 
                        variant="destructive"
                        onClick={handleDeleteClick}
                        className="flex items-center gap-2 sm:text-sm sm:px-2 sm:py-1.5"
                      >
                        <Trash2 className="h-4 w-4 sm:h-3 sm:w-3" />
                        Delete Movie
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {showDeleteConfirm && movie && (
            <div className="space-y-4 sm:space-y-3">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Trash2 className="h-5 w-5 text-red-600 sm:h-4 sm:w-4" />
                  <h3 className="font-semibold text-red-800 sm:text-base">Confirm Deletion</h3>
                </div>
                <p className="text-red-700 sm:text-sm">
                  Are you sure you want to delete "{movie.title}"? This action cannot be undone.
                </p>
              </div>

              <div className="flex justify-end gap-2">
                <Button 
                  variant="outline" 
                  onClick={handleDeleteCancel}
                  disabled={isDeleting}
                  className="sm:text-sm sm:px-3 sm:py-1.5"
                >
                  Cancel
                </Button>
                <Button 
                  variant="destructive"
                  onClick={handleDeleteConfirm}
                  disabled={isDeleting}
                  className="flex items-center gap-2 sm:text-sm sm:px-3 sm:py-1.5"
                >
                  {isDeleting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white sm:h-3 sm:w-3"></div>
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 sm:h-3 sm:w-3" />
                      Delete Movie
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MovieDetailsModal
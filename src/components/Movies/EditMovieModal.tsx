import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Save, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { useUpdateMovieMutation } from '@/store/movies/moviesApi.ts'
import type { EditMovieFormData, MovieDetail } from '@/types/api.ts'
import { Button } from '../ui/button'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

const editMovieSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  year: z.number().min(1888, 'Year must be at least 1888').max(new Date().getFullYear() - 4, 'Year is too far in the future'),
  format: z.enum(['VHS', 'DVD', 'Blu-Ray'])
})

interface EditMovieModalProps {
  movie: MovieDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSaveSuccess?: () => void
}

export const EditMovieModal: React.FC<EditMovieModalProps> = ({ 
  movie, 
  open, 
  onOpenChange,
  onSaveSuccess
}) => {
  const [updateMovie, { isLoading }] = useUpdateMovieMutation()
  const [errorMessage, setErrorMessage] = useState('')
  const [actors, setActors] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EditMovieFormData>({
    resolver: zodResolver(editMovieSchema)
  })

  useEffect(() => {
    if (movie && open) {
      setValue('title', movie.title)
      setValue('year', movie.year)
      setValue('format', movie.format)
      setActors(movie.actors.map(actor => actor.name))
      setErrorMessage('')
    }
  }, [movie, open, setValue])

  const onSubmit = async (data: EditMovieFormData) => {
    if (!movie) return

    try {
      setErrorMessage('')
      const filteredActors = actors.filter(actor => actor.trim() !== '')
      
      const result = await updateMovie({
        id: movie.id,
        data: {
          title: data.title,
          year: data.year,
          format: data.format,
          actors: filteredActors
        }
      }).unwrap()

      if (result.status === 1) {
        onOpenChange(false)
        onSaveSuccess?.()
      }
    } catch (error: unknown) {
      console.error('Error updating movie:', error)
      if (typeof error === 'object' && error !== null && 'data' in error) {
        const errorData = error.data as { message?: string }
        setErrorMessage(errorData.message || 'Failed to update movie. Please try again.')
      } else {
        setErrorMessage('Failed to update movie. Please try again.')
      }
    }
  }

  const handleClose = () => {
    reset()
    setActors([])
    setErrorMessage('')
    onOpenChange(false)
  }

  const addActor = () => {
    setActors([...actors, ''])
  }

  const removeActor = (index: number) => {
    setActors(actors.filter((_, i) => i !== index))
  }

  const updateActor = (index: number, value: string) => {
    const newActors = [...actors]
    newActors[index] = value
    setActors(newActors)
  }

  if (!movie) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg sm:max-w-full sm:w-full sm:m-4">
        <DialogClose onClick={handleClose} />
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 sm:text-lg">
            <Save className="h-5 w-5 sm:h-4 sm:w-4" />
            Edit Movie
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 pt-2 space-y-4 sm:p-4 sm:space-y-3">
          {errorMessage && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded sm:p-2 sm:text-sm">
              {errorMessage}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="edit-title" className="sm:text-sm">Title *</Label>
            <Input
              id="edit-title"
              {...register('title')}
              placeholder="Enter movie title"
              className="sm:text-sm"
            />
            {errors.title && (
              <p className="text-sm text-red-600 sm:text-xs">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-year" className="sm:text-sm">Year *</Label>
            <Input
              id="edit-year"
              type="number"
              {...register('year', { valueAsNumber: true })}
              placeholder="Enter release year"
              className="sm:text-sm"
            />
            {errors.year && (
              <p className="text-sm text-red-600 sm:text-xs">{errors.year.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-format" className="sm:text-sm">Format *</Label>
            <select
              id="edit-format"
              {...register('format')}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 sm:p-1.5 sm:text-sm"
            >
              <option value="DVD">DVD</option>
              <option value="Blu-Ray">Blu-Ray</option>
              <option value="VHS">VHS</option>
            </select>
            {errors.format && (
              <p className="text-sm text-red-600 sm:text-xs">{errors.format.message}</p>
            )}
          </div>

          {/* Actors */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="sm:text-sm">Actors</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addActor}
                className="flex items-center gap-1 sm:text-sm sm:px-2 sm:py-1"
              >
                <Plus className="h-4 w-4 sm:h-3 sm:w-3" />
                Add Actor
              </Button>
            </div>
            
            {actors.length === 0 && (
              <p className="text-sm text-gray-500 sm:text-xs">No actors added yet. Click "Add Actor" to add some.</p>
            )}

            <div className="space-y-2">
              {actors.map((actor, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={actor}
                    onChange={(e) => updateActor(index, e.target.value)}
                    placeholder="Enter actor name"
                    className="flex-1 sm:text-sm"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeActor(index)}
                    className="flex-shrink-0 sm:px-2 sm:py-1"
                  >
                    <X className="h-4 w-4 sm:h-3 sm:w-3" />
                  </Button>
                </div>
              ))}
            </div>
            
            {actors.length > 0 && actors.some(actor => actor.trim() === '') && (
              <p className="text-sm text-red-600 sm:text-xs">
                Please fill in all actor names or remove empty fields
              </p>
            )}
          </div>
        </form>

        <DialogFooter className="sm:p-4">
          <Button 
            type="submit" 
            onClick={handleSubmit(onSubmit)}
            disabled={isLoading}
            className="flex items-center gap-2 sm:text-sm sm:px-3 sm:py-1.5"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white sm:h-3 sm:w-3"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 sm:h-3 sm:w-3" />
                Save Changes
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default EditMovieModal
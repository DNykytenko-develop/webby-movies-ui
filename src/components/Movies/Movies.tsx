import { Film, Plus, Upload } from 'lucide-react'
import React, { useState } from 'react'

import { Button } from '../ui/button'
import { Card, CardHeader, CardTitle } from '../ui/card'
import { AddMovieModal } from './AddMovieModal'
import { ImportMoviesModal } from './ImportMoviesModal'
import { MoviesList } from './MoviesList'
import { SearchSwitcher } from './SearchSwitcher'

export const Movies: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false)

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between sm:flex-row flex-col">
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
              <Film className="h-6 w-6" />
              Movies Management
            </CardTitle>
            <div className="flex mt-4 sm:mt-0 sm:flex-row flex-col items-center gap-2">
              <Button 
                onClick={() => setIsImportModalOpen(true)}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                Import Movies
              </Button>
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add New Movie
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
      <SearchSwitcher />
      <MoviesList />
      <AddMovieModal 
        open={isAddModalOpen} 
        onOpenChange={setIsAddModalOpen} 
      />
      <ImportMoviesModal 
        open={isImportModalOpen} 
        onOpenChange={setIsImportModalOpen} 
      />
    </div>
  )
}

export default Movies
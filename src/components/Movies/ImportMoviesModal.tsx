import { AlertCircle, CheckCircle, FileText, Upload } from 'lucide-react'
import React, { useRef, useState } from 'react'

import { useImportMoviesMutation } from '../../store/movies/moviesApi'
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'

interface ImportMoviesModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const ImportMoviesModal: React.FC<ImportMoviesModalProps> = ({
  open,
  onOpenChange,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [importMovies, { isLoading, isSuccess, isError }] = useImportMoviesMutation()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === 'text/plain') {
      setSelectedFile(file)
    } else {
      alert('Please select a valid text file (.txt)')
    }
  }

  const handleImport = async () => {
    if (!selectedFile) return

    try {
      await importMovies(selectedFile).unwrap()
    } catch (err) {
      console.error('Import failed:', err)
    }
  }

  const handleClose = () => {
    setSelectedFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md sm:max-w-full sm:w-full sm:m-4">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 sm:text-lg">
            <Upload className="h-5 w-5 sm:h-4 sm:w-4" />
            Import Movies from File
          </DialogTitle>
          <div className="text-sm text-gray-600 mt-2 sm:text-xs">
            Upload a text file containing movie information. The file should follow the format:
            <br />
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block sm:text-[0.6rem]">
              Title: Movie Title<br />
              Release Year: YYYY<br />
              Format: VHS/DVD/Blu-Ray<br />
              Stars: Actor 1, Actor 2, Actor 3
            </code>
          </div>
        </DialogHeader>

        <div className="px-6 space-y-4 sm:px-4 sm:space-y-3">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center sm:p-4">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,text/plain"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label 
              htmlFor="file-upload" 
              className="cursor-pointer flex flex-col items-center gap-2"
            >
              <FileText className="h-8 w-8 text-gray-400 sm:h-6 sm:w-6" />
              <div>
                <p className="text-sm font-medium sm:text-sm">Click to select file</p>
                <p className="text-xs text-gray-500 sm:text-[0.6rem]">Only .txt files are supported</p>
              </div>
            </label>
          </div>

          {selectedFile && (
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200 sm:p-2">
              <FileText className="h-4 w-4 text-blue-600 sm:h-3 sm:w-3" />
              <span className="text-sm font-medium text-blue-800 sm:text-xs">{selectedFile.name}</span>
              <span className="text-xs text-blue-600 sm:text-[0.6rem]">({(selectedFile.size / 1024).toFixed(1)} KB)</span>
            </div>
          )}

          {isSuccess && (
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200 sm:p-2">
              <CheckCircle className="h-4 w-4 text-green-600 sm:h-3 sm:w-3" />
              <span className="text-sm text-green-800 sm:text-xs">Movies imported successfully!</span>
            </div>
          )}

          {isError && (
            <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200 sm:p-2">
              <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0 sm:h-3 sm:w-3" />
              <pre className="text-sm text-red-800 whitespace-pre-wrap sm:text-xs">Import failed. Please try again.</pre>
            </div>
          )}
        </div>

        <DialogFooter className="sm:p-4">
          <Button variant="outline" onClick={handleClose} className="sm:text-sm sm:px-3 sm:py-1.5">
            {isSuccess ? 'Close' : 'Cancel'}
          </Button>
          <Button 
            onClick={handleImport} 
            disabled={!selectedFile || isLoading}
            className="flex items-center gap-2 sm:text-sm sm:px-3 sm:py-1.5"
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent sm:h-3 sm:w-3" />
                Importing...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 sm:h-3 sm:w-3" />
                Import Movies
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ImportMoviesModal
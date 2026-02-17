'use client'

import { useState, useRef, useCallback } from 'react'
import { Upload, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UploadZoneProps {
  onUpload: (files: FileList) => void
  loading?: boolean
}

export function UploadZone({ onUpload, loading }: UploadZoneProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true)
    } else if (e.type === 'dragleave') {
      setIsDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files)
    }
  }, [onUpload])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files)
    }
  }

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={cn(
        'relative border-2 border-dashed rounded-2xl p-8 transition-all duration-200 cursor-pointer',
        isDragActive
          ? 'border-emerald-400 bg-emerald-400/10'
          : 'border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30'
      )}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        multiple
        onChange={handleChange}
        className="hidden"
        disabled={loading}
      />
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-emerald-400/20 flex items-center justify-center">
          {isDragActive ? (
            <ImageIcon className="w-6 h-6 text-emerald-400" />
          ) : (
            <Upload className="w-6 h-6 text-emerald-400" />
          )}
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-white/90">
            Drop screenshots here or click to browse
          </p>
          <p className="text-xs text-white/50 mt-1">
            Supports PNG, JPG, Webp up to 10MB each
          </p>
        </div>
        {loading && (
          <div className="mt-2 flex items-center gap-2 text-sm text-emerald-400">
            <div className="w-4 h-4 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
            Processing images...
          </div>
        )}
      </div>
    </div>
  )
}
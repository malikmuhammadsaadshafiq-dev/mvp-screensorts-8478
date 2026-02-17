'use client'

import { useState } from 'react'
import { Trash2, Download, Tag, Calendar, FileImage } from 'lucide-react'
import { formatBytes } from '@/lib/utils'

interface ImageItem {
  id: string
  name: string
  originalSize: number
  compressedSize: number
  timestamp: string
  hash: string
  dataUrl: string
  tags: string[]
}

interface ImageCardProps {
  image: ImageItem
  onDelete: (id: string) => void
  onRename: (id: string, newName: string) => void
  isDuplicate?: boolean
}

export function ImageCard({ image, onDelete, onRename, isDuplicate }: ImageCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(image.name)
  const [showPreview, setShowPreview] = useState(false)

  const handleSave = () => {
    if (editName.trim() && editName !== image.name) {
      onRename(image.id, editName.trim())
    }
    setIsEditing(false)
  }

  const savings = Math.round((1 - image.compressedSize / image.originalSize) * 100)

  return (
    <>
      <div className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 hover:border-emerald-400/30 transition-all duration-200">
        {isDuplicate && (
          <div className="absolute top-2 right-2 z-10 px-2 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-xs font-medium text-amber-300">
            Possible Duplicate
          </div>
        )}
        <div 
          className="aspect-video bg-black/20 relative cursor-pointer overflow-hidden"
          onClick={() => setShowPreview(true)}
        >
          {image.dataUrl ? (
            <img 
              src={image.dataUrl} 
              alt={image.name}
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <FileImage className="w-8 h-8 text-white/30" />
            </div>
          )}
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            {isEditing ? (
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                className="flex-1 bg-white/10 border border-emerald-400/50 rounded px-2 py-1 text-sm text-white/90 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                autoFocus
              />
            ) : (
              <h3 
                className="font-medium text-white/90 text-sm truncate cursor-pointer hover:text-emerald-400 transition-colors"
                onClick={() => setIsEditing(true)}
                title="Click to rename"
              >
                {image.name}
              </h3>
            )}
            <button
              onClick={() => onDelete(image.id)}
              className="p-1.5 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
              aria-label="Delete image"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-white/50">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(image.timestamp).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-white/40">{formatBytes(image.compressedSize)}</span>
              <span className="text-xs text-emerald-400 font-medium">-{savings}%</span>
            </div>
            <div className="flex gap-1">
              {image.tags.slice(0, 2).map((tag, i) => (
                <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/10 rounded-full text-xs text-white/60">
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showPreview && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowPreview(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <img 
              src={image.dataUrl} 
              alt={image.name}
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setShowPreview(false)}
              className="absolute -top-12 right-0 text-white/80 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
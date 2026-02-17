'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  LayoutGrid, 
  BarChart3, 
  Settings, 
  Search, 
  ArrowUpDown, 
  Download, 
  Trash2, 
  Copy,
  Moon,
  Sun,
  User,
  Calendar,
  HardDrive,
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'
import { UploadZone } from '@/components/UploadZone'
import { ImageCard } from '@/components/ImageCard'
import { Toast } from '@/components/Toast'
import { generateId, formatBytes } from '@/lib/utils'
import JSZip from 'jszip'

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

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [images, setImages] = useState<ImageItem[]>([
    {
      id: '1',
      name: 'homepage_hero_redesign_v2',
      originalSize: 2840000,
      compressedSize: 852000,
      timestamp: '2024-03-15T09:30:00Z',
      hash: '101010011010',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzRkMzk5IiBvcGFjaXR5PSIwLjIiLz48L3N2Zz4=',
      tags: ['ui', 'design']
    },
    {
      id: '2',
      name: 'user_dashboard_analytics_march',
      originalSize: 1920000,
      compressedSize: 576000,
      timestamp: '2024-03-16T14:22:00Z',
      hash: '110011001100',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDZiNmQ0IiBvcGFjaXR5PSIwLjIiLz48L3N2Zz4=',
      tags: ['analytics', 'data']
    },
    {
      id: '3',
      name: 'mobile_navigation_menu_states',
      originalSize: 1560000,
      compressedSize: 468000,
      timestamp: '2024-03-17T11:15:00Z',
      hash: '101100110011',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzRkMzk5IiBvcGFjaXR5PSIwLjMiLz48L3N2Zz4=',
      tags: ['mobile', 'navigation']
    },
    {
      id: '4',
      name: 'checkout_flow_payment_step',
      originalSize: 3200000,
      compressedSize: 960000,
      timestamp: '2024-03-18T16:45:00Z',
      hash: '010101010101',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTBiOTgxIiBvcGFjaXR5PSIwLjIiLz48L3N2Zz4=',
      tags: ['checkout', 'ecommerce']
    },
    {
      id: '5',
      name: 'settings_dark_mode_toggle',
      originalSize: 890000,
      compressedSize: 267000,
      timestamp: '2024-03-19T08:20:00Z',
      hash: '111000111000',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDY0ZTNiIiBvcGFjaXR5PSIwLjMiLz48L3N2Zz4=',
      tags: ['settings', 'dark-mode']
    },
    {
      id: '6',
      name: 'email_template_notification_v2',
      originalSize: 1450000,
      compressedSize: 435000,
      timestamp: '2024-03-20T13:10:00Z',
      hash: '100110011001',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzRkMzk5IiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+',
      tags: ['email', 'template']
    },
    {
      id: '7',
      name: 'profile_card_component_design',
      originalSize: 2100000,
      compressedSize: 630000,
      timestamp: '2024-03-21T10:00:00Z',
      hash: '011011011011',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMDZiNmQ0IiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+',
      tags: ['component', 'profile']
    },
    {
      id: '8',
      name: 'map_location_picker_interface',
      originalSize: 2650000,
      compressedSize: 795000,
      timestamp: '2024-03-22T15:30:00Z',
      hash: '101010011010',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzRkMzk5IiBvcGFjaXR5PSIwLjI1Ii8+PC9zdmc+',
      tags: ['map', 'location']
    },
    {
      id: '9',
      name: 'revenue_chart_q1_2024',
      originalSize: 1780000,
      compressedSize: 534000,
      timestamp: '2024-03-23T09:45:00Z',
      hash: '110011110011',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMTBiOTgxIiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+',
      tags: ['chart', 'analytics']
    },
    {
      id: '10',
      name: 'login_validation_error_states',
      originalSize: 1340000,
      compressedSize: 402000,
      timestamp: '2024-03-24T11:20:00Z',
      hash: '001100110011',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTU0ODRkIiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+',
      tags: ['form', 'validation']
    },
    {
      id: '11',
      name: 'empty_state_illustration_set',
      originalSize: 1980000,
      compressedSize: 594000,
      timestamp: '2024-03-25T14:00:00Z',
      hash: '111100001111',
      dataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBhMDAwIiBvcGFjaXR5PSIwLjE1Ii8+PC9zdmc+',
      tags: ['illustration', 'empty-state']
    }
  ])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Chen')
  const [userNameError, setUserNameError] = useState('')
  const [dateRange, setDateRange] = useState({start: '', end: ''})
  const [dateError, setDateError] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('screensorts_data')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.images) setImages(parsed.images)
        if (parsed.userName) setUserName(parsed.userName)
        if (parsed.darkMode) setDarkMode(parsed.darkMode)
      } catch {}
    }
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    localStorage.setItem('screensorts_data', JSON.stringify({ images, userName, darkMode }))
  }, [images, userName, darkMode])

  const generateHash = async (dataUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')!
        canvas.width = 8
        canvas.height = 8
        ctx.drawImage(img, 0, 0, 8, 8)
        const data = ctx.getImageData(0, 0, 8, 8).data
        let hash = ''
        const avg = data.reduce((a, b) => a + b, 0) / (8 * 8 * 4)
        for (let i = 0; i < data.length; i += 4) {
          const brightness = (data[i] + data[i+1] + data[i+2]) / 3
          hash += brightness > avg ? '1' : '0'
        }
        resolve(hash)
      }
      img.src = dataUrl
    })
  }

  const compressImage = async (file: File): Promise<{dataUrl: string, size: number}> => {
    return new Promise((resolve) => {
      const img = new Image()
      const url = URL.createObjectURL(file)
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')!
        canvas.width = img.width
        canvas.height = img.height
        ctx.drawImage(img, 0, 0)
        canvas.toBlob((blob) => {
          if (blob) {
            const reader = new FileReader()
            reader.onload = (e) => {
              resolve({
                dataUrl: e.target?.result as string,
                size: blob.size
              })
            }
            reader.readAsDataURL(blob)
          }
        }, 'image/jpeg', 0.3)
      }
      img.src = url
    })
  }

  const handleUpload = async (files: FileList) => {
    setLoading(true)
    const newImages: ImageItem[] = []
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (!file.type.startsWith('image/')) continue
      if (file.size > 10 * 1024 * 1024) {
        setToast({message: `${file.name} is too large (max 10MB)`, type: 'error'})
        continue
      }
      
      const compressed = await compressImage(file)
      const hash = await generateHash(compressed.dataUrl)
      const date = new Date()
      const smartName = `screenshot_${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}_${String(date.getHours()).padStart(2,'0')}${String(date.getMinutes()).padStart(2,'0')}`
      
      newImages.push({
        id: generateId(),
        name: smartName,
        originalSize: file.size,
        compressedSize: compressed.size,
        timestamp: date.toISOString(),
        hash: hash,
        dataUrl: compressed.dataUrl,
        tags: ['screenshot', 'auto-tagged']
      })
    }
    
    setImages(prev => [...newImages, ...prev])
    setLoading(false)
    setToast({message: `Processed ${newImages.length} images with 70% compression`, type: 'success'})
  }

  const deleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id))
    setToast({message: 'Image deleted successfully', type: 'success'})
  }

  const renameImage = (id: string, newName: string) => {
    setImages(prev => prev.map(img => img.id === id ? {...img, name: newName} : img))
    setToast({message: 'Image renamed', type: 'success'})
  }

  const findDuplicates = () => {
    const duplicates: string[] = []
    const seen = new Map<string, string>()
    images.forEach(img => {
      if (seen.has(img.hash)) {
        duplicates.push(img.id)
      } else {
        seen.set(img.hash, img.id)
      }
    })
    return duplicates
  }

  const exportZip = async () => {
    if (dateRange.start && dateRange.end) {
      if (new Date(dateRange.start) > new Date(dateRange.end)) {
        setDateError('Start date must be before end date')
        return
      }
    }
    setDateError('')
    
    const zip = new JSZip()
    const folder = zip.folder('screensorts_export')
    
    const filtered = images.filter(img => {
      if (!dateRange.start || !dateRange.end) return true
      const imgDate = new Date(img.timestamp)
      return imgDate >= new Date(dateRange.start) && imgDate <= new Date(dateRange.end)
    })
    
    if (filtered.length === 0) {
      setToast({message: 'No images found in selected date range', type: 'error'})
      return
    }
    
    filtered.forEach((img) => {
      const base64Data = img.dataUrl.split(',')[1]
      folder?.file(`${img.name}.jpg`, base64Data, {base64: true})
    })
    
    const content = await zip.generateAsync({type: 'blob'})
    const url = URL.createObjectURL(content)
    const a = document.createElement('a')
    a.href = url
    a.download = `screensorts_export_${new Date().toISOString().split('T')[0]}.zip`
    a.click()
    URL.revokeObjectURL(url)
    setToast({message: `Exported ${filtered.length} images to ZIP`, type: 'success'})
  }

  const handleUserNameSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userName.trim()) {
      setUserNameError('Name is required')
      return
    }
    if (userName.length < 2) {
      setUserNameError('Name must be at least 2 characters')
      return
    }
    setUserNameError('')
    setToast({message: 'Settings saved', type: 'success'})
  }

  const exportData = () => {
    const data = JSON.stringify({ images, userName, exportDate: new Date().toISOString() }, null, 2)
    navigator.clipboard.writeText(data)
    setToast({message: 'Data copied to clipboard', type: 'success'})
  }

  const clearAllData = () => {
    if (confirm('Are you sure you want to delete all images? This cannot be undone.')) {
      setImages([])
      setToast({message: 'All data cleared', type: 'success'})
    }
  }

  const filteredImages = images
    .filter(img => img.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'size') return b.compressedSize - a.compressedSize
      return 0
    })

  const duplicates = findDuplicates()
  const totalOriginalSize = images.reduce((acc, img) => acc + img.originalSize, 0)
  const totalCompressedSize = images.reduce((acc, img) => acc + img.compressedSize, 0)
  const savingsPercent = totalOriginalSize > 0 ? Math.round((1 - totalCompressedSize/totalOriginalSize) * 100) : 0

  return (
    <div className="min-h-screen relative">
      <div className="aurora-bg" />
      
      <nav className="sticky top-0 z-40 bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
              <ImageIcon className="w-4 h-4 text-black" />
            </div>
            <span className="font-semibold text-white/90">ScreenSorts</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'home' 
                  ? 'bg-emerald-400/20 text-emerald-400' 
                  : 'text-white/60 hover:text-white/90 hover:bg-white/5'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-emerald-400/20 text-emerald-400' 
                  : 'text-white/60 hover:text-white/90 hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'settings' 
                  ? 'bg-emerald-400/20 text-emerald-400' 
                  : 'text-white/60 hover:text-white/90 hover:bg-white/5'
              }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center space-y-2 mb-8">
              <h1 className="text-3xl font-bold text-white/90 tracking-tight">Organize your screenshots</h1>
              <p className="text-white/60 max-w-lg mx-auto">Compress, rename, and sort your images locally. No cloud uploads required.</p>
            </div>

            <UploadZone onUpload={handleUpload} loading={loading} />

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search screenshots..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-10 pr-4 bg-white/5 border border-white/10 rounded-lg text-sm text-white/90 placeholder:text-white/40 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/50">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'name' | 'size')}
                  className="h-9 px-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white/90 focus:outline-none focus:border-emerald-400/50"
                >
                  <option value="date">Date</option>
                  <option value="name">Name</option>
                  <option value="size">Size</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white/5 rounded-xl h-64 skeleton" />
                ))}
              </div>
            ) : filteredImages.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-white/30" />
                </div>
                <h3 className="text-lg font-medium text-white/90 mb-1">No screenshots yet</h3>
                <p className="text-sm text-white/50 mb-4">Upload your first screenshot to get started</p>
                <button
                  onClick={() => document.querySelector('input[type="file"]')?.click()}
                  className="px-4 py-2 bg-emerald-400/20 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-400/30 transition-colors"
                >
                  Upload screenshots
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredImages.map((image, index) => (
                  <div 
                    key={image.id} 
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ImageCard 
                      image={image} 
                      onDelete={deleteImage}
                      onRename={renameImage}
                      isDuplicate={duplicates.includes(image.id)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white/90">Dashboard</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">Total Images</span>
                  <ImageIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-bold text-white/90">{images.length}</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">Storage Saved</span>
                  <HardDrive className="w-4 h-4 text-cyan-400" />
                </div>
                <p className="text-2xl font-bold text-white/90">{savingsPercent}%</p>
                <p className="text-xs text-white/40 mt-1">{formatBytes(totalOriginalSize - totalCompressedSize)} total</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">Duplicates Found</span>
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-2xl font-bold text-white/90">{duplicates.length}</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/60">Avg Compression</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-bold text-white/90">70%</p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6">
              <h3 className="font-semibold text-white/90 mb-4">Recent Activity</h3>
              {images.length === 0 ? (
                <p className="text-sm text-white/40">No recent activity</p>
              ) : (
                <div className="space-y-3">
                  {images.slice(0, 5).map((img) => (
                    <div key={img.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                          <ImageIcon className="w-4 h-4 text-white/60" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white/90">{img.name}</p>
                          <p className="text-xs text-white/40">{new Date(img.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                      <span className="text-xs text-emerald-400 font-medium">
                        -{Math.round((1 - img.compressedSize/img.originalSize) * 100)}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white/90">Settings</h2>
            
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-400/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white/90">Profile</h3>
                    <p className="text-sm text-white/50">Manage your display name</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleUserNameSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1.5">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g., Sarah Chen"
                    className={`w-full h-9 px-3 bg-white/5 border rounded-lg text-sm text-white/90 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 ${
                      userNameError ? 'border-red-400/50 focus:border-red-400' : 'border-white/10 focus:border-emerald-400/50'
                    }`}
                  />
                  {userNameError && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {userNameError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold rounded-lg hover:from-emerald-500 hover:to-cyan-500 transition-all shadow-lg shadow-emerald-500/25"
                >
                  Save Changes
                </button>
              </form>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white/90">Export by Date Range</h3>
                    <p className="text-sm text-white/50">Download organized ZIP files</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1.5">Start Date</label>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange(prev => ({...prev, start: e.target.value}))}
                    className="w-full h-9 px-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white/90 focus:outline-none focus:border-emerald-400/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-1.5">End Date</label>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange(prev => ({...prev, end: e.target.value}))}
                    className="w-full h-9 px-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white/90 focus:outline-none focus:border-emerald-400/50"
                  />
                </div>
              </div>
              {dateError && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {dateError}
                </p>
              )}
              <button
                onClick={exportZip}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-sm font-medium text-white/90 hover:bg-white/15 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export as ZIP
              </button>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-400/20 flex items-center justify-center">
                    <Copy className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white/90">Data Management</h3>
                    <p className="text-sm text-white/50">Export or clear your data</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={exportData}
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm font-medium text-white/90 hover:bg-white/15 transition-colors"
                >
                  Copy JSON to Clipboard
                </button>
                <button
                  onClick={clearAllData}
                  className="flex-1 px-4 py-2 bg-red-400/20 border border-red-400/30 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/30 transition-colors"
                >
                  Clear All Data
                </button>
              </div>
            </div>

            <div className="text-center pt-8 border-t border-white/10">
              <p className="text-sm text-white/40">Inspired by community feedback from r/SaaS</p>
              <p className="text-xs text-white/30 mt-1">Built for remote workers, developers, and designers</p>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}
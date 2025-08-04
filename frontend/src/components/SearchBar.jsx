import  { useState, useEffect } from 'react'
import { Search, X, User, Briefcase, FileText, Settings } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { jobDescriptions } from '../data/jobDescriptions'

const SearchBar = ({ onFeatureNavigate }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const { user } = useAuth()

  const searchData = {
    recruiter: [
      { id: 'REC001', name: 'Gokul Kumar', type: 'user', icon: User },
      { id: 'REC002', name: 'Govardhnan', type: 'user', icon: User },
      { id: 'REQ001', name: 'Harini Krishnan', type: 'user', icon: User },
      { id: 'REQ002', name: 'Kovarthini', type: 'user', icon: User },
      { name: 'Upload Files', type: 'feature', action: 'upload', icon: FileText },
      { name: 'Applications', type: 'feature', action: 'applications', icon: User },
      { name: 'AI Ranking', type: 'feature', action: 'ai-ranking', icon: Settings },
      { name: 'Resume Ranking', type: 'feature', action: 'ranking', icon: Settings }
    ],
    requestor: [
      { id: 'REC001', name: 'Gokul Kumar', type: 'user', icon: User },
      { id: 'REC002', name: 'Govardhnan', type: 'user', icon: User },
      { id: 'REQ001', name: 'Harini Krishnan', type: 'user', icon: User },
      { id: 'REQ002', name: 'Kovarthini', type: 'user', icon: User },
      { name: 'Workflow Status', type: 'feature', action: 'workflow', icon: Settings },
      { name: 'Ranking Tables', type: 'feature', action: 'rankings', icon: FileText },
      { name: 'Shared Resumes', type: 'feature', action: 'shared-resumes', icon: FileText }
    ],
    candidate: Object.entries(jobDescriptions).map(([key, job]) => ({
      name: job.title,
      type: 'job',
      key,
      icon: Briefcase,
      ...job
    }))
  }

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const data = searchData[user?.role] || []
    const filtered = data.filter(item => 
      item.name?.toLowerCase().includes(query.toLowerCase()) ||
      item.id?.toLowerCase().includes(query.toLowerCase())
    )
    setResults(filtered.slice(0, 5))
  }, [query, user?.role])

  const handleResultClick = (result) => {
    if (result.type === 'feature') {
      window.dispatchEvent(new CustomEvent('navigate-to-tab', { detail: result.action }))
    } else if (result.type === 'job') {
      window.dispatchEvent(new CustomEvent('navigate-to-job', { detail: result }))
    }
    setIsOpen(false)
    setQuery('')
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 shadow-sm border border-gray-200 dark:border-gray-600"
      >
        <Search className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 dropdown-container entering">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={user?.role === 'candidate' ? 'Search for jobs...' : 'Search users or features...'}
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500"
                autoFocus
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
          
          <div className="max-h-64 overflow-y-auto">
            {results.length > 0 ? (
              results.map((result, index) => (
                <button
                  key={index}
                  onClick={() => handleResultClick(result)}
                  className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                >
                  <result.icon className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{result.name}</p>
                    {result.id && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">ID: {result.id}</p>
                    )}
                    {result.type === 'job' && (
                      <p className="text-xs text-blue-600 dark:text-blue-400">{result.department}</p>
                    )}
                  </div>
                </button>
              ))
            ) : query.trim() ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                No matches found
              </div>
            ) : (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                {user?.role === 'candidate' ? 'Type to search for jobs' : 'Type to search users or features'}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchBar
 
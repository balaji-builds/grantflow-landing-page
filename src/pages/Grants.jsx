import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'
import { ArrowLeft, DollarSign, Calendar, Check } from 'lucide-react'

export default function Grants() {
  const [grants, setGrants] = useState([])
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchGrants()
  }, [])

  const fetchGrants = async () => {
    try {
      const { data, error } = await supabase
        .from('grants')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setGrants(data || [])
    } catch (error) {
      console.error('Error fetching grants:', error)
    } finally {
      setLoading(false)
    }
  }

  const applyForGrant = async (grantId) => {
    if (!user) {
      navigate('/login')
      return
    }

    console.log('=== DEBUG INFO ===')
    console.log('User object:', user)
    console.log('User ID from auth:', user.id)
    console.log('User ID type:', typeof user.id)
    console.log('Grant ID:', grantId)
    console.log('===================')
    
    setApplying(grantId)
    try {
      // Check if already applied
      const { data: existingApplication, error: checkError } = await supabase
        .from('applications')
        .select('*')
        .eq('user_id', user.id)
        .eq('grant_id', grantId)
        .maybeSingle()

      if (checkError) {
        console.error('Error checking existing application:', checkError)
      }

      if (existingApplication) {
        alert('You have already applied for this grant')
        return
      }

      // Create application
      const insertData = {
        user_id: user.id,
        grant_id: grantId,
        status: 'pending'
      }
      
      console.log('Inserting application with data:', insertData)
      
      const { data, error } = await supabase
        .from('applications')
        .insert(insertData)
        .select()

      if (error) {
        console.error('Supabase insert error:', error)
        console.error('Error details:', JSON.stringify(error, null, 2))
        throw error
      }
      
      console.log('Application created successfully:', data)
      alert('Application submitted successfully!')
    } catch (error) {
      console.error('Error applying for grant:', error)
      alert(`Failed to submit application: ${error.message || error}`)
    } finally {
      setApplying(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading grants...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-24 px-4 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
            {user && (
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-xl border border-slate-700 transition-all duration-200"
              >
                View My Applications
              </button>
            )}
          </div>
          <h1 className="text-4xl font-bold mb-2">Available Grants</h1>
          <p className="text-slate-400">Discover and apply for funding opportunities</p>
        </div>

        {/* Grants Grid */}
        {grants.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/30 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-lg">No grants available at the moment</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grants.map((grant, index) => (
              <motion.div
                key={grant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{grant.title || 'Untitled Grant'}</h3>
                    <p className="text-slate-400 text-sm line-clamp-2">
                      {grant.description || 'No description available'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {grant.amount && (
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-indigo-400" />
                      <span className="text-slate-300">Up to ${grant.amount.toLocaleString()}</span>
                    </div>
                  )}
                  {grant.deadline && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-indigo-400" />
                      <span className="text-slate-300">
                        Deadline: {new Date(grant.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => applyForGrant(grant.id)}
                  disabled={applying === grant.id}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {applying === grant.id ? (
                    'Applying...'
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Apply Now
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

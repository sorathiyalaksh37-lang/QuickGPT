import React, { useState, useEffect } from 'react'
import { dummyPublishedImages } from '../assets/assets'
import Loading from './Loading'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Community = () => {
  const [loading, setLoading] = useState(true)
  const [images, setImages] = useState([])
  const [imageErrors, setImageErrors] = useState({})
  const { axios, token } = useAppContext()

  const fetchImages = async () => {
    try {
      console.log('📸 Fetching community images...');
      const { data } = await axios.get('/api/user/published-images', {
        headers: { Authorization: token }
      })
      
      if(data.success && data.images && data.images.length > 0){
        setImages(data.images)
        console.log(`✅ Loaded ${data.images.length} images`);
      } else {
        if (dummyPublishedImages && dummyPublishedImages.length > 0) {
          setImages(dummyPublishedImages)
        } else {
          setImages([])
        }
      }
    } catch (error) {
      console.error('❌ Fetch images error:', error)
      if (dummyPublishedImages && dummyPublishedImages.length > 0) {
        setImages(dummyPublishedImages)
        toast.info('Showing sample images (API not available)')
      } else {
        setImages([])
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchImages()
  }, [])

  const handleImageError = (index, imageUrl) => {
    console.error(`❌ Image ${index} failed to load:`, imageUrl);
    setImageErrors(prev => ({ ...prev, [index]: true }));
  };

  if (loading) return <Loading />

  return (
    <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-scroll'>
      <h2 className='text-2xl font-semibold mb-6 text-gray-800 dark:text-purple-100'>
        Community Images Gallery
      </h2>

      {images.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {images.map((item, index) => (
            <div 
              key={index} 
              className='relative group rounded-lg overflow-hidden border 
              border-gray-200 dark:border-purple-700 shadow-sm hover:shadow-xl 
              transition-all duration-300 bg-white dark:bg-gray-800'
            >
              {!imageErrors[index] ? (
                <img 
                  src={item.imageUrl} 
                  alt={`Community image by ${item.userName || 'Anonymous'}`}
                  className='w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer'
                  onError={() => handleImageError(index, item.imageUrl)}
                  onClick={() => window.open(item.imageUrl, '_blank')}
                  loading="lazy"
                />
              ) : (
                <div className='w-full h-56 bg-gray-100 dark:bg-gray-700 flex items-center justify-center'>
                  <div className='text-center p-4'>
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className='text-xs text-gray-500'>Image failed to load</p>
                  </div>
                </div>
              )}
              <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                <p className='text-xs text-white truncate'>
                  Created by {item.userName || 'Anonymous'}
                </p>
                {item.createdAt && (
                  <p className='text-xs text-gray-300'>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center gap-4 mt-20'>
          <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className='text-center text-gray-600 dark:text-purple-200 text-lg'>
            No Images Available Yet
          </p>
          <p className='text-center text-gray-500 dark:text-purple-300 text-sm'>
            Generate and publish images from the chat to see them here!
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className='mt-4 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition shadow-md'
          >
            Go to Chat
          </button>
        </div>
      )}
    </div>
  )
}

export default Community;
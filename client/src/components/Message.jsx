import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import moment from 'moment'
import Markdown from 'react-markdown'

const Message = ({ message }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (typeof Prism !== 'undefined') {
      Prism.highlightAll()
    }
  }, [message.content])

  const content = typeof message.content === 'string' ? message.content : String(message.content || '');
  const timestamp = message.timestamp || Date.now();
  const isImage = message.isImage === true;

  return (
    <div className="message-enter">
      {message.role === "user" ? (
        <div className='flex items-start justify-end my-4 gap-2'>
          <div className='flex flex-col gap-2 p-3 px-4 bg-purple-50 dark:bg-[#57317C]/30
          border border-purple-200 dark:border-[#80609F]/30 rounded-2xl max-w-2xl'>
            <p className='text-sm dark:text-primary whitespace-pre-wrap break-words'>{content}</p>
            <span className='text-xs text-gray-400 dark:text-[#B1A6C0]'>
              {moment(timestamp).fromNow()}
            </span>
          </div>
          <img className='w-8 h-8 rounded-full' src={assets.user_icon} alt='User' />
        </div>
      ) : (
        <div className='inline-flex flex-col gap-2 p-3 px-4 max-w-2xl bg-gray-100 dark:bg-[#57317C]/30 
        border border-gray-200 dark:border-[#80609F]/30 rounded-2xl my-4'>
          {isImage ? (
            <div className='flex flex-col gap-2'>
              {!imageError ? (
                <img 
                  className='w-full max-w-md rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity' 
                  src={content} 
                  alt='AI Generated'
                  onError={() => setImageError(true)}
                  onClick={() => window.open(content, '_blank')}
                  loading="lazy"
                />
              ) : (
                <div className='w-full max-w-md p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-center'>
                  <p className='text-red-500 dark:text-red-400 text-sm'>⚠️ Failed to load image</p>
                  <a href={content} target='_blank' rel='noopener noreferrer' className='text-purple-500 text-xs underline mt-2 inline-block'>
                    Try opening directly
                  </a>
                </div>
              )}
              <a href={content} target='_blank' rel='noopener noreferrer' className='text-xs text-purple-500 hover:text-purple-600 text-center'>
                🔗 Open image in new tab
              </a>
            </div>
          ) : (
            <div className='text-sm dark:text-primary prose prose-sm max-w-none'>
              <Markdown>{content}</Markdown>
            </div>
          )}
          <span className='text-xs text-gray-400 dark:text-[#B1A5C0]'>
            {moment(timestamp).fromNow()}
          </span>
        </div>
      )}
    </div>
  )
}

export default Message;
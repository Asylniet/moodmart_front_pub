import React from 'react';
import useOrderStore from '@/store/order';

const Comments: React.FC = () => {
    const {comment, setComment} = useOrderStore();
    
    return (
        <div className='mb-4'>
            <label className='block' htmlFor='comment'>комментарий</label>
            <input
              type='text'
              id='comment'
              className='w-full border border-gray-300 py-2 px-4 text-m focus:outline-none'
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
        </div>
    )
};

export default Comments;
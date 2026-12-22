import React from 'react'
import EmptyImage from "../../assets/png/empty.gif"

function EmptyPage() {
    return (
        <div className='w-full  flex justify-center'>
            <img className='w-60 h-60' src={EmptyImage} />
        </div>
    )
}

export default EmptyPage
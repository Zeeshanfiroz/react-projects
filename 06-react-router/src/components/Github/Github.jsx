import React from 'react'
import { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'

function Github() {
  const data = useLoaderData()
    // const [data, setData] = useState([1,2])
    // useEffect(() => {
    //   fetch('https://api.github.com/users/zeeshanfiroz')
    //   .then(response => response.json())
    //   .then(data =>{
    //     console.log(data);
    //     setData(data);
    //   })

    // }, [])
    
  return (
    <>
    <div className='text-center m-5 bg-gray-500 text-white p-4'>Github following: {data.following}</div>
    <img src={data.avatar_url} alt="git profile" />
    </>
  )
}

export default Github

export const githubInfoLoder = async () => {
  const response = await fetch('https://api.github.com/users/zeeshanfiroz')
  return response.json()
  
}
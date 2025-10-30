import React from 'react'
import { Link } from 'react-router-dom';

const Categories = () => {
    const cat = [
        {
            name:"Government",
            color:"bg-blue-200",
            to:"/categories/Government",
            img:"https://static.toiimg.com/thumb/msid-97161684,imgsize-49094,width-1000,height-562,resizemode-8/97161684.jpg"
        },
        {
            name:"Education",
            color:"bg-red-200",
            to:"/categories/Education",
            img:"https://static.vecteezy.com/system/resources/previews/021/773/898/large_2x/abstract-collage-of-education-and-intelligence-wallpaper-ai-generated-photo.jpg"
        },
        {
            name:"Business",
            color:"bg-green-200",
            to:"/categories/business",
            img:"https://cdn.pixabay.com/photo/2014/04/05/12/20/business-316906_1280.jpg"
        },
        {
            name:"Hobbies",
            color:"bg-purple-200",
            to:"/categories/Hobbies",
            img:"https://c8.alamy.com/comp/RY5MF7/my-hobby-related-RY5MF7.jpg"
        },
        {
            name:"Comedy",
            color:"bg-pink-200",
            to:"/categories/Comedy",
            img:"https://origin-staticv2.sonyliv.com/landscape_thumb/1000113867_rev.jpg"
        },
        
    ];
  return (
    <div className='h-screen lg:h-[78vh]'>
        <div className='px-4 lg:px-12 py-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
            {cat.map((items,i) => (
                <Link
                to={items.to}
                key={i}
                className={`rounded px-8 py-4 text-xl font-semibold ${items.color} hover:scale-105 shadow-xl transition-all duration-300 relative h-[22vh] overflow-hidden `}
                >
                    <div>{items.name}</div>
                    <div  className="w-[100%] flex items-center justify-end absolute -bottom-2 -right-2">
                    <img 
                    src={items.img} 
                    alt="category"
                    className="rounded rotate-12 h-[15vh] md:h-[17vh] lg:h-[18vh]"/>
                    </div>
                </Link>
                
                
            ))}
        </div>
    </div>
  );
};

export default Categories;
import React from 'react';
import { Link } from 'react-router-dom';

const Blogs = () => {
  const blogData = [
    {
      title: 'How Digital Marketing Can Help a Business Succeed',
      image: '/digital ad.jpg',
      link: '/how-digital-marketing-can-help-a-business-succeed'
    },
    {
      title: 'Best Practices to Optimize Your Site for Mobile',
      image: '/blog-img-6-cmprsd.jpg',
      link: '/best-practices-to-optimize-your-site-for-mobile'
    }
    
  ];

  return (
    <div className='bg-white min-h-screen py-20 px-4 sm:px-6 lg:px-8 pt-45'>
      <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-[#267860]'>Blogs</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-7xl mx-auto'>

        {blogData.map((blog, index) => (
          <Link
            to={blog.link}
            key={index}
            className='block bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden'
          >
            <div className='p-4'>
              <h2 className='text-lg font-semibold mb-4 text-[#1462A7]'>{blog.title}</h2>
              <div className='relative aspect-[16/9] overflow-hidden rounded-xl group'>
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="absolute top-0 left-0 w-full h-[150%] object-cover object-top transition-transform duration-500 group-hover:-translate-y-40"
                />
              </div>
            </div>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default Blogs;

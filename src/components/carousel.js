import React from 'react';
import "./style.css"
import img1 from '../asset/img1.jpg';
import img2 from '../asset/img2.jpg';
import img3 from '../asset/img3.jpg';

export default function Carousel() {
  const images = [img1, img2, img3];

  return (

    // <div className="position-relative">
    //   <div
    //     id="carouselExampleCaptions"
    //     className="carousel slide"
    //     data-bs-ride="carousel"
    //     data-bs-interval="3000" 
    //   >
    //     <div className="carousel-inner border">
    //       {images.map((img, index) => (
    //         <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
    //           <img
    //             src={img}
    //             className="d-block w-100"
    //             alt={`Slide ${index + 1}`}
    //             style={{ height: '400px', objectFit: 'cover' }}
    //           />
    //         </div>
    //       ))}
    //     </div>

        
    //     <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    //       <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    //       <span className="visually-hidden">Previous</span>
    //     </button>
    //     <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    //       <span className="carousel-control-next-icon" aria-hidden="true"></span>
    //       <span className="visually-hidden">Next</span>
    //     </button>
    //   </div>

    //   {/* Search Bar Overlay */}
    //   <div className="position-absolute top-50 start-50 translate-middle w-75" style={{ zIndex: 10 }}>
    //     <form className="d-flex ">
    //       <input className="form-control me-2 " style={{"border-color":"black"}} type="search" placeholder="Search" />
    //       <button className="btn btn-outline border" type="submit" id="searchbutton">Search</button>
    //     </form>
    //   </div>
    // </div>
  );
}
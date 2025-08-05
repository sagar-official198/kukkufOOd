import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';
import Cards from "../components/cards.js";
import img1 from '../asset/img1.jpg';
import img2 from '../asset/img2.jpg';
import img3 from '../asset/img3.jpg';

export default function Home() {
  const [search, setSearch] = useState('');
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);
  const images = [img1, img2, img3];

  const loadData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/fooddata", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        }
      });
      response = await response.json();
      setFoodItem(response[0]);
      setFoodCat(response[1]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ background: 'linear-gradient(to right, #fffde7, #f1f8e9)', minHeight: '100vh' }}>
      <Navbar />

      {/* Carousel with Search */}
      <div className="position-relative">
        <div
          id="carouselExampleCaptions"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="3000"
        >
          <div className="carousel-inner border">
            {images.map((img, index) => (
              <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                <img
                  src={img}
                  className="d-block w-100"
                  alt={`Slide ${index + 1}`}
                  style={{ height: '400px', objectFit: 'cover', filter: 'brightness(0.6)' }}
                />
              </div>
            ))}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        {/* Search Bar Overlay */}
        <div className="position-absolute top-50 start-50 translate-middle w-75" style={{ zIndex: 10 }}>
          <div className="d-flex justify-content-center">
            <input
              className="form-control me-2 shadow-sm border-success"
              type="search"
              placeholder="Search food..."
              style={{ backgroundColor: "#ffffffcc", borderRadius: "8px" }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="container-fluid px-4 mt-4 pb-5">
        {foodCat.length > 0 ? (
          foodCat.map((data) => (
            <div key={data._id} className="mb-5">
              <h3
                className="mb-3 fw-bold border-start border-4 ps-3 border-success"
                style={{ fontSize: "1.5rem", color: "#2e7d32" }}
              >
                {data.CategoryName}
              </h3>
              <hr />
              <div className="row g-4">
                {foodItem.length > 0 ? (
                  foodItem
                    .filter(
                      (item) =>
                        item.CategoryId === data._id &&
                        item.name.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((filterItems) => (
                      <div key={filterItems._id} className="col-12 col-md-6 col-lg-3">
                        <Cards foodItem={filterItems} options={filterItems.options[0]} />
                      </div>
                    ))
                ) : (
                  <div>No item found.</div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-5">No Categories Found</div>
        )}
      </div>

      <Footer />
    </div>
  );
}

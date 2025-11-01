import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Card from "./Card";
import Carousel from "./Carousel";


const Home = () => {
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);
  const [loading, setLoading] = useState(true); // State for loading
  const [search, setSearch] = useState(""); // State for search input

  const loadData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/foodData", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        }
      });

      response = await response.json();
      console.log(response); // Log the entire response

      // Set foodItem and foodCat based on the correct response structure
      setFoodItem(response.foodItems || []); // Use the correct property
      setFoodCat(response.foodCategories || []); // Use the correct property
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false); // Set loading to false after data is fetched
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <Navbar />
      <Carousel search={search} setSearch={setSearch} /> {/* Pass search state to Carousel */}
      <div className='container'>
        {loading ? (
          <div>Loading...</div> // Show loading state
        ) : (
          Array.isArray(foodCat) && foodCat.length > 0
            ? foodCat.map((data) => (
                <div key={data._id} className="row mb-3">
                  <div className="fs-3 m-3">{data.CategoryName}</div> {/* Display the category name */}
                  <hr />
                  {foodItem.length > 0 ? (
                    foodItem
                      .filter(item => 
                        item.CategoryName === data.CategoryName && 
                        item.name.toLowerCase().includes(search.toLowerCase()) // Filter items by category and search
                      )
                      .map(item => (
                        <div key={item._id} className="col-12 col-md-6 col-lg-3">
                          <Card 
                            foodItem={item} // Pass the correct item
                            options={item.options && item.options.length > 0 ? item.options[0] : {}} // Safely access options
                          />
                        </div>
                      ))
                  ) : (
                    <div>NO such Data found</div>
                  )}
                </div>
              ))
            : <div>No categories available</div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Home;
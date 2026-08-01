import { useState, useEffect } from "react";
import RestroCard from "./RestroCard";
import Skeleton from "./Skeleton";

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.3750183&lng=78.5202949&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
      );

      const json = await response.json();

      //   const restaurantData =
      //     json.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
      //       ?.restaurants;

      const restaurantData =
        json.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants;

      setRestaurants(restaurantData || []);
    } catch (error) {
      console.error("Error: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="body-container">
      <div className="body-content">
        <h1>
          Let's get you fed, at Jet Speed! 🚀 
          <br /> What are you <span>craving</span> today?
        </h1>
        <div className="restro-search-container">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 restro-search-icon"
            width="24"
            height="24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>

          <input
            type="text"
            className="restro-search"
            placeholder="Search your fav restaurants..."
          />
          <button className="restro-search-btn">Go!</button>
        </div>

        <div className="restro-card-container">
          {restaurants.length ? (
            restaurants.map((res) => (
              <RestroCard key={res?.info?.id} restroData={res?.info} />
            ))
          ) : (
            <Skeleton />
          )}
        </div>
      </div>
    </div>
  );
};

export default Body;

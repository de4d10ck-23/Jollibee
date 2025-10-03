import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import axios from "axios";
import { useState, useEffect } from "react";

// Define the category interface
interface Category {
  id: string;
  default_name: string;
  img_name: string;
}

function Category() {
  const [categoryList, setCategoryList] = useState<Category[]>([]);

  useEffect(() => {
    axios
      .get("http://192.168.0.89:3000/category_list")
      .then((response) => {
        setCategoryList(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <h2 className="text-center mt-3 mb-0">Menu</h2>
      <Swiper
        spaceBetween={10}
        pagination={false}
        modules={[Pagination]}
        className="mySwiper"
        breakpoints={{
          0: {
            slidesPerView: 3,
          },
          480: {
            slidesPerView: 5,
          },
          768: {
            slidesPerView: 7,
          },
        }}
      >
        {categoryList.map((category, index) => (
          <SwiperSlide key={index}>
            <div>
              <a href={category.id}>
                <img
                  src={`http://192.168.0.89:3000/category_img/${category.img_name}`}
                  alt={category.default_name}
                />
                <p>{category.default_name}</p>
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}

export default Category;

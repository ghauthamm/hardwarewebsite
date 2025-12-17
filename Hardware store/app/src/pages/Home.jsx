import React, { useState } from 'react';
import { Carousel } from 'react-bootstrap';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import WiresFrontPage from './Frontpage/WiresFrontPage';
import PipesFrontPage from './Frontpage/PipesFrontPage';
import FittingsFrontPage from './Frontpage/FittingsFrontPage';
import HitachiFrontPage from './Frontpage/HitachiDrillFrontPage';
import BoschDrillFrontPage from './Frontpage/BoschDrillFrontPage';
import BeltsFrontPage from './Frontpage/BeltsFrontPage';
import ChainsFrontPage from './Frontpage/ChainsFrontPage';


const Home = ({ fitcomponent }) => {

  const GoToWires = () => {
    fitcomponent("Products", "Wires");
  };
  const GoToPipes = () => {
    fitcomponent("Products", "Pipes");
  };
  const GoToFittings = () => {
    fitcomponent("Products", "Fittings");
  };
  const GoToDrillMachine = () => {
    fitcomponent("Products", "DrillMachine");
  };
  const GoToBoschDrillMachine = () => {
    fitcomponent("Products", "BoschDrill");
  };
  const GoToHeat = () => {
    fitcomponent("Products", "HeatGun");
  };
  const GoToBulbs = () => {
    fitcomponent("Products", "Bulbs");
  };
  const GoToBelts = () => {
    fitcomponent("Products", "Belts");
  };
  const GoToChains = () => {
    fitcomponent("Products", "Chains");
  };
  const GoToBearing = () => {
    fitcomponent("Products", "Bearing");
  };

  const [currentIndex, setCurrentIndex] = useState(0);

  // Array of categories with images and onClick functions
  const categories = [
    { name: "Wires & Cables", imageSrc: "Images/wires1.png", onClick: GoToWires },
    { name: "Pipes", imageSrc: "Images/pipes2.png", onClick: GoToPipes },
    { name: "PVC Fittings", imageSrc: "Images/pvc-fittings.jpg", onClick: GoToFittings },
    { name: "Lightings", imageSrc: "Images/bulbs.jpg", onClick: GoToBulbs },
    { name: "Drill Machine", imageSrc: "Images/drill.jpg", onClick: GoToDrillMachine },
    { name: "Bosch Drill Machine", imageSrc: "Images/bosch2.webp", onClick: GoToBoschDrillMachine },
    { name: "Heat Gun And Air Bowlers", imageSrc: "Images/heatgun.jpg", onClick: GoToHeat },
    { name: "Belts", imageSrc: "Images/belts.webp", onClick: GoToBelts },
    { name: "Chains", imageSrc: "Images/chains.jpg", onClick: GoToChains },
    { name: "Bearings", imageSrc: "Images/bearing.webp", onClick: GoToBearing },
  ];
  

  const nextSlide = () => {
    const newIndex = (currentIndex + 1) % Math.ceil(categories.length / 4);
    setCurrentIndex(newIndex);
  };

  // Function to handle previous slide
  const prevSlide = () => {
    const newIndex = currentIndex === 0 ? Math.ceil(categories.length / 4) - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  // Function to generate slides
  const generateSlides = () => {
    const start = currentIndex * 4;
    const end = start + 4;
    return categories.slice(start, end).map((category, index) => (
      <div key={index} className="one col-lg-3 col-md-6 col-12">
        <div className="image-container position-relative">
          <img className="img-fluid" src={category.imageSrc} style={{width: '180px', height: '180px'}} alt="" onClick={category.onClick} />
          <div className="bottom mt-2">
            <h3>{category.name}</h3>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div>
      <section id="home">
        <div class="container">
          <h2> <span>Welcome to Sivaraj & CO</span> <br /> Your Online Hardware and Electrical Store</h2>
          <p>Get your product delivered to your doorstep.</p>
          <button onClick={GoToWires}>Explore Now</button>
        </div>
      </section>

      <div>
        {/*<section id="new" className="w-100 container-fluid mt-4">
          <div className="row">
            <div className="one col-lg-4 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/wire.jpg" alt="" />
                <div className="centered">
                  <h2>Finolex</h2>
                  <button className="btn btn-dark" onClick={GoToInterior}>Buy Now</button>
                </div>
              </div>
            </div>
            <div className="one col-lg-4 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/exterior.png" alt="" />
                <div className="centered">
                  <h2>Hitachi</h2>
                  <button className="btn btn-dark" onClick={GoToExterior}>Buy Now</button>
                </div>
              </div>
            </div>

            <div className="one col-lg-4 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/Wood.png" alt="" />
                <div className="centered">
                  <h2>Wood Paints</h2>
                  <button className="btn btn-dark" onClick={GoToWoods}>Buy Now</button>
                </div>
              </div>
            </div>

          </div>
  </section >*/}
      </div>




      <section id="Featured" className="my-5 pb-2">
        <div className="container text-center pt-5">
          <h3>Featured Finolex Products</h3>
          <hr className="mx-auto" />
          <h4 className='pb-2'>Best Selling Finolex Wires</h4>
          {/* <div className="row mt-5">
            <div className="one col-lg-3 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/wires1.png" alt="" onClick={GoToWires} />
                <div className="bottom mt-2">
                  <h2>Wires & Cables</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/pipes2.png" alt="" onClick={GoToPipes} />
                <div className="bottom mt-2">
                  <h2>Pipes</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/pvc-fittings.jpg" alt="" onClick={GoToFittings} />
                <div className="bottom mt-2">
                  <h2>PVC Fittings</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-12 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/bulbs.jpg" alt="" onClick={GoToBulbs} />
                <div className="bottom mt-2">
                  <h2>Lightings</h2>
                </div>
              </div>
            </div>
          </div> */}
          <WiresFrontPage />

          <h4>Best Selling Finolex Pipes</h4>
          <hr className="mx-auto" />
          <PipesFrontPage />

          <h4>Best Selling Finolex Fittings</h4>
          <hr className="mx-auto" />
          <FittingsFrontPage />


        </div>

        <div className="container text-center py-2">
          <h3>Featured Hitachi Products</h3>
          <hr className="mx-auto" />
          <p>Best Selling Hitachi Drilling Machines</p>
          <HitachiFrontPage />

        </div>

        <div className="container text-center py-3">
          <h3>Featured Bosch Products</h3>
          <hr className="mx-auto" />
          <p>Best Selling Bosch Drilling Machines</p>
          <BoschDrillFrontPage/>

        </div>

        <div className="container text-center py-3">
          <h3>Featured Fenner Products</h3>
          <hr className="mx-auto" />
          <p>Best Selling Fenner Belts</p>
          <BeltsFrontPage/>

        </div>

        <div className="container text-center py-3">
          <h3>Featured Diamond Products</h3>
          <hr className="mx-auto" />
          <p>Best Selling Diamond Chains</p>
          <ChainsFrontPage/>

        </div>

      </section>

      {/* <section id="Category" className="my-5 pb-5">
        <div className="container text-center mt-5">
          <h3>Shop By Categories</h3>
          <hr className="mx-auto" />

          <div className="row mt-5">
            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/wires1.png" alt="" onClick={GoToWires} />
                <div className="bottom mt-2">
                  <h2>Wires & Cables</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/pipes2.png" alt="" onClick={GoToPipes} />
                <div className="bottom mt-2">
                  <h2>Pipes</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/pvc-fittings.jpg" alt="" onClick={GoToFittings} />
                <div className="bottom mt-2">
                  <h2>PVC Fittings</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/bulbs.jpg" alt="" onClick={GoToBulbs} />
                <div className="bottom mt-2">
                  <h2>Lightings</h2>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/drill.jpg" alt="" onClick={GoToDrillMachine} />
                <div className="bottom mt-2">
                  <h2>Drill Machine</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height w-150" src="Images/bosch2.webp" alt="" onClick={GoToBoschDrillMachine} />
                <div className="bottom mt-2">
                  <h2>Drill Machine</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height w-80" src="Images/heatgun.jpg" alt="" onClick={GoToHeat} />
                <div className="bottom mt-2">
                  <h2>Heat Gun And Air Bowlers</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/belts.webp" alt="" onClick={GoToBelts} />
                <div className="bottom mt-2">
                  <h2>Belts</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/chains.jpg" alt="" onClick={GoToChains} />
                <div className="bottom mt-2">
                  <h2>Chains</h2>
                </div>
              </div>
            </div>

            <div className="one col-lg-3 col-md-6 col-12">
              <div className="image-container position-relative">
                <img className="img-fluid same-height" src="Images/bearing.webp" alt="" onClick={GoToBearing} />
                <div className="bottom mt-2">
                  <h2>Bearings</h2>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section> */}

      <section id="Category" className="my-5 pb-5">
      <div className="container text-center mt-5">
        <h3>Shop By Categories</h3>
        <hr className="mx-auto" />

        <div className="row mt-5">
          {generateSlides()}
        </div>

        <div className="slideshow-arrows pt-5">
          {currentIndex !== 0 && (
            <FaChevronLeft className="prev-slide" onClick={prevSlide} />
          )}
          {(currentIndex + 1) * 4 < categories.length && (
            <FaChevronRight className="next-slide" onClick={nextSlide} />
          )}
        </div>
      </div>
    </section>

      

      <section id="about" className="my-5 py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <Carousel>
                <Carousel.Item>
                  <img
                    className="d-block w-100 rounded same-height "
                    src="Images/hardware store.jpg"
                    alt="First slide"
                  />
                </Carousel.Item>
                <Carousel.Item>
                  <img
                    className="d-block w-100 rounded same-height"
                    src="Images/hardware 3.jpg"
                    alt="Second slide"
                  />
                </Carousel.Item>
              </Carousel>
            </div>
            <div className="col-lg-6 d-flex align-items-center">
              <div>
                <h2 className="mb-4">About Us</h2>
                <p className="text-muted">
                  Sivaraj & CO is your one-stop destination for all your hardware and electrical needs. With a wide range of products and top-notch customer service, we strive to make your shopping experience seamless and convenient.
                </p>
                <p className="text-muted">
                  Our mission is to provide high-quality products at competitive prices, delivered right to your doorstep. Whether you're a professional contractor or a DIY enthusiast, we have everything you need to get the job done.
                </p>
                <p className="text-muted">
                  Shop with confidence at Sivaraj & CO and join our growing community of satisfied customers.
                </p>
                {/* <h3 className="mt-4">Why Choose Us?</h3>
                <ul className="text-muted">
                  <li>Wide selection of products</li>
                  <li>Competitive prices</li>
                  <li>Top-notch customer service</li>
                  <li>Convenient online shopping experience</li>
                  <li>Fast and reliable delivery</li>
                  <li>Customer satisfaction guarantee</li>
                </ul> */}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
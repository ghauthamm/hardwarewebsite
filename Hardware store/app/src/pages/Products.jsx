import React, { useEffect, useState } from 'react';
import Wires from './Products/Wires';
import Pipes from './Products/Pipes';
import Fittings from './Products/Fittings';
import DrillMachine from './Products/DrillMachine';
import BoschDrill from './Products/BoschDrillMachine';
import HeatGun from './Products/HeatGun';
import Bulbs from './Products/Bulbs';
import Belts from './Products/Belts';
import Chains from './Products/chains';
import Bearing from './Products/Bearing';
// import Sidebar from '../components/sidebar';

const Products = ({ productref, componentrender }) => {
    const [component, setComponent] = useState("Wires");

    const render = () => {
        switch (component) {
            case "Wires":
                // console.log(component);
                return <Wires componentrender={componentrender} />;
            // return <Wires category={component} componentrender={componentrender} />;
            case "Pipes":
                return <Pipes componentrender={componentrender} />;
            case "Fittings":
                return <Fittings componentrender={componentrender} />;
            case "DrillMachine":
                return <DrillMachine componentrender={componentrender} />;
            case "BoschDrill":
                return <BoschDrill componentrender={componentrender} />;
            case "HeatGun":
                return <HeatGun componentrender={componentrender} />;
            case "Bulbs":
                return <Bulbs componentrender={componentrender} />;
            case "Belts":
                return <Belts componentrender={componentrender} />;
            case "Chains":
                return <Chains componentrender={componentrender} />;
            case "Bearing":
                return <Bearing componentrender={componentrender} />;
            default:
                return null;
        }
    };

    useEffect(() => {
        switch (productref) {
            case "Wires":
            case "Pipes":
            case "Fittings":
            case "DrillMachine":
            case "BoschDrill":
            case "HeatGun":
            case "Bulbs":
            case "Belts":
            case "Chains":
            case "Bearing":
                setComponent(productref);
                break;
            default:
                break;
        }
    }, [productref]);

    return (
        <div className='container-fluid'>
            <div className="row">
                <div className="col-auto col-sm-2 bg-white d-flex flex-column justify-content-between min-vh-100">
                    <div className="mt-2">
                        <div className='text-center'>
                            <a className="text-decoration-none d-flex align-items-center text-black d-none d-sm-inline" role="button">
                                <span>Product Categories</span>
                            </a>
                            <hr className='mx-auto d-none d-sm-block'></hr>
                        </div>


                        <ul className="nav nav-pills flex-column" id="parentM">
                            <li className="nav-item my-1">
                                <a href="#submenu1" className="nav-link text-black d-flex justify-content-between align-items-center" data-bs-toggle="collapse" aria-current="page">
                                    <span className='d-none d-sm-inline'>Finolex</span>
                                    <i className='bi bi-arrow-down-short'></i>
                                </a>

                                <ul className="nav collapse ms-2 flex-column" id="submenu1" data-bs-parent="#parentM">
                                    <li className={`nav-item ${component === "Wires" ? "active" : ""}`}>
                                        <a className="nav-link  text-black" href="#" aria-current="page" onClick={() => setComponent("Wires")}>Wires & Cables</a>
                                    </li>
                                    <li className={`nav-item mt-2 ${component === "Pipes" ? "active" : ""}`}>
                                        <a className="nav-link text-black" href="#" onClick={() => setComponent("Pipes")}>Pipes</a>
                                    </li>
                                    <li className={`nav-item mt-2 ${component === "Fittings" ? "active" : ""}`}>
                                        <a className="nav-link text-black" href="#" onClick={() => setComponent("Fittings")}>Fittings</a>
                                    </li>
                                    {/* <li className={`nav-item mt-2 ${component === "Bulbs" ? "active" : ""}`}>
                                        <a className="nav-link text-black" href="#" onClick={() => setComponent("Bulbs")}>Lightings</a>
                                    </li> */}
                                </ul>
                            </li>

                            <li className="nav-item my-1">
                                <a href="#submenu2" className="nav-link text-black d-flex justify-content-between align-items-center" data-bs-toggle="collapse" aria-current="page">
                                    <span className='d-none d-sm-inline'>Hitachi</span>
                                    <i className='bi bi-arrow-down-short'></i>
                                </a>
                                <ul className="nav collapse ms-2 flex-column dropup" id="submenu2" data-bs-parent="#parentM">
                                    <li className="nav-item">
                                        <a className="nav-link  text-black" href="#" aria-current="page" onClick={() => setComponent("DrillMachine")}>Drill Machine</a>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item my-1">
                                <a href="#submenu3" className="nav-link text-black d-flex justify-content-between align-items-center" data-bs-toggle="collapse" aria-current="page">
                                    <span className='d-none d-sm-inline'>Bosch</span>
                                    <i className='bi bi-arrow-down-short'></i>
                                </a>
                                <ul className="nav collapse ms-2 flex-column dropup" id="submenu3" data-bs-parent="#parentM">
                                    <li className="nav-item">
                                        <a className="nav-link  text-black" href="#" aria-current="page" onClick={() => setComponent("BoschDrill")}>Drill Machine</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link text-black" href="#" onClick={() => setComponent("HeatGun")}>Heat Gun And Air Bowlers</a>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item my-1">
                                <a href="#submenu4" className="nav-link text-black d-flex justify-content-between align-items-center" data-bs-toggle="collapse" aria-current="page">
                                    <span className='d-none d-sm-inline'>Fenner</span>
                                    <i className='bi bi-arrow-down-short'></i>
                                </a>
                                <ul className="nav collapse ms-2 flex-column dropup" id="submenu4" data-bs-parent="#parentM">
                                    <li className="nav-item">
                                        <a className="nav-link  text-black" href="#" aria-current="page" onClick={() => setComponent("Belts")}>Belts</a>
                                    </li>

                                </ul>
                            </li>

                            <li className="nav-item my-1">
                                <a href="#submenu5" className="nav-link text-black d-flex justify-content-between align-items-center" data-bs-toggle="collapse" aria-current="page">
                                    <span className='d-none d-sm-inline'>Diamond</span>
                                    <i className='bi bi-arrow-down-short'></i>
                                </a>
                                <ul className="nav collapse ms-2 flex-column dropup" id="submenu5" data-bs-parent="#parentM">
                                    <li className="nav-item">
                                        <a className="nav-link  text-black" href="#" aria-current="page" onClick={() => setComponent("Chains")}>Chains</a>
                                    </li>

                                </ul>
                            </li>

                            <li className="nav-item my-1">
                                <a href="#submenu6" className="nav-link text-black d-flex justify-content-between align-items-center" data-bs-toggle="collapse" aria-current="page">
                                    <span className='d-none d-sm-inline'>SKF</span>
                                    <i className='bi bi-arrow-down-short'></i>
                                </a>
                                <ul className="nav collapse ms-2 flex-column dropup" id="submenu6" data-bs-parent="#parentM">
                                    <li className="nav-item">
                                        <a className="nav-link  text-black" href="#" aria-current="page" onClick={() => setComponent("Bearing")}>Bearing</a>
                                    </li>

                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>

                <main role="main" className="col-md-10 px-md-4 col-sm-10 col-9">
                    <div className="container text-center py-2">
                        <h3>Our Featured Products</h3>
                        <hr className="mx-auto" />
                        <p>Here you can check our new products with fair prices</p>
                    </div>
                    {render()}
                </main>

            </div>
        </div>
    );
};

export default Products;

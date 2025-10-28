import React from 'react'
import './Sidebar.css';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { CiMenuBurger } from "react-icons/ci";
import { FaHome } from "react-icons/fa";
import { LiaProductHunt } from "react-icons/lia";
import { PiShoppingCart } from "react-icons/pi";
import { IoAdd } from "react-icons/io5";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Sidebar = () => {
    return (
        <div>
            <div>
                {/* sidebar */}
                <Row>
                    <Col>
                        <div className='sidebar'>
                            <div className='menu'>
                                <div className='me'> <CiMenuBurger className='m' /> Menu</div>
                                <div>
                                    <ul className='menus'>
                                        <li> <a href="#hom"> <FaHome /> Home</a></li>
                                        <li> <a href="#product"> <LiaProductHunt /> Product</a></li>
                                        <li> <a href="#car"> <PiShoppingCart /> Cart </a> </li>
                                        <li> <a href="#ap"> <IoAdd /> Add Product</a></li>

                                    </ul>
                                </div>
                            </div>
                        </div></Col>
                    <Col>
                        <div className='h'>

                            <div>
                                <span className='ho' id='hom'> <FaHome className='hi' />  HOME </span>
                            </div>

                            <img src="https://www.news-medical.net/images/news/ImageForNews_808838_17461258694907356.jpg" alt="" className='homeimg' />


                        </div>
                    </Col>
                     <div className='h'>
                            <div>
                                <span className='ho' id='product'> <LiaProductHunt className='pr' />  PRODUCT </span>
                            </div>
                           <img src="https://i.ytimg.com/vi/IBlIMdCyVgw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAdPgE8zgq6MmyB1fN1xEYffhybtw" alt="" className='productimg' />
                        </div>

<span className='ca'id='car'> <PiShoppingCart className='pr' />  CART </span>
                       
                             <Card className='card' style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://img.pikbest.com/png-images/20250306/playful-cartoon-fried-chicken-in-a-red-bucket_11577100.png!w700wp" />
      
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Add to Cart</Button>
      </Card.Body>
    </Card>

 <div className='add'>

                            <div>
                                <span className='ho' id='ap'> <IoAdd className='pa' />  ADD PRODUCT </span>
                            </div>

                            <img src="https://www.tasteofhome.com/wp-content/uploads/2025/07/30-Summer-Desserts-That-Are-No-Bake-and-Oh-So-Easy_TOHcom23_27515_P2_MD_03_22_6b.jpg" alt="" className='homeimg' />


                        </div>

  
                        
                </Row>
            </div>

























        </div>
    )
}

export default Sidebar

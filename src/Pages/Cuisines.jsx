import React, {useEffect, useState} from "react";
import{Breadcrumb, Row, Col, Button} from "react-bootstrap";
import CuisinesTable from ",,/components/CuisinesTable";
import CuisinesModal from ",,/components/CuisinesModal";
import  axios from "axios";

const Cuisines = () => {
  const [show, setShow] = useState(false);
  const [listofCuisines, setlistofCuisines] = useState([]);
  
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(()=> {
    axios.get("http://localhost:3005/api/Cuisines").then((responce)=> {
      console.log(responce);
      setlistofCuisines(responce.data);
  })
},[]);

  return (
    <div className="mx-3 my-3">
    <Breadcrumb>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#">Cuisine</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-1">
        <h1>List of Cuisine</h1>
      </div>

      <Row>
        <Col md={{span: 4, offset: 8}}>
        <div className="d-grind mb-1">
          <Button variant="success" onClick={() => handleShow()}>Select Cuisine</Button>
        </div>

        </Col>
      </Row>
      <CuisinesModal show={show} handleClose={handleClose}/>
      <CuisinesTable data={listofCuisines}/> 
      </div>
  )
}
export default Cuisines;
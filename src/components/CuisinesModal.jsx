import React from 'react'
import { ModalTitle } from 'react-bootstrap';
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const CuisineModal = ({show, handleClose}) => {
  return (
    <div>
      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
        <ModalHeader.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </ModalHeader.Header>
        <Modal.Body>Ctrl + your dreams.</Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default CuisineModal
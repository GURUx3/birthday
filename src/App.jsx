// App.jsx
import { useState } from "react";
import styled from "styled-components";
import "./App.css";
const Container = styled.div`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fcefee; /* soft background for surprise effect */
`;

const Button = styled.button`
  background: linear-gradient(135deg, #ff4d6d, #ff914d);
  border: none;
  padding: 16px 32px;
  border-radius: 16px;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalBox = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 16px;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const CloseBtn = styled.button`
  background: crimson;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 0.9rem;
  float: right;
  margin-bottom: 10px;

  &:hover {
    background: darkred;
  }
`;

function App() {
  const [open, setOpen] = useState(false);

  return (
    <Container>
      <Button onClick={() => setOpen(true)}>🎁 Open the Gift</Button>

      {open && (
        <ModalOverlay>
          <ModalBox>
            <CloseBtn onClick={() => setOpen(false)}>X</CloseBtn>
            <iframe
              width="100%"
              height="500"
              src="https://www.youtube.com/embed/JwkpcpEo3hc?autoplay=1&mute=0"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </ModalBox>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default App;

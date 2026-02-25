import React, { useState } from 'react';
import axios from 'axios';
import styled, { createGlobalStyle, keyframes } from 'styled-components';

// Global Styles
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
  }
  body {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #1f293a;
  }
`;

// Keyframes
const animateBlink = keyframes`
  0% { background: #0ef; }
  25% { background: #2c4766; }
`;

// Styled Components
const Container = styled.div`
  position: relative;
  width: 256px;
  height: 256px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const LoginBox = styled.div`
  position: absolute;
  width: 400px;
`;

const Form = styled.form`
  width: 100%;
  padding: 0 50px;
`;

const Title = styled.h2`
  font-size: 2em;
  color: #0ef;
  text-align: center;
`;

const InputBox = styled.div`
  position: relative;
  margin: 25px 0;
`;

const Input = styled.input`
  width: 100%;
  height: 50px;
  background: transparent;
  border: 2px solid #2c4766;
  outline: none;
  border-radius: 40px;
  font-size: 1em;
  color: #fff;
  padding: 0 20px;
  transition: .5s ease;

  &:focus,
  &:valid {
    border-color: #0ef;
  }

  &:focus + label,
  &:valid + label {
    top: 1px;
    font-size: .8em;
    background: #1f293a;
    padding: 0 6px;
    color: #0ef;
  }
`;

const Label = styled.label`
  position: absolute;
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
  font-size: 1em;
  color: #fff;
  pointer-events: none;
  transition: .5s ease;
`;

const ForgotPass = styled.div`
  margin: -15px 0 10px;
  text-align: center;

  a {
    font-size: .85em;
    color: #fff;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Button = styled.button`
  width: 100%;
  height: 45px;
  background: #0ef;
  border: none;
  outline: none;
  border-radius: 40px;
  cursor: pointer;
  font-size: 1em;
  color: #1f293a;
  font-weight: 600;
`;

const SignupLink = styled.div`
  margin: 20px 0 10px;
  text-align: center;

  a {
    font-size: 1em;
    color: #0ef;
    text-decoration: none;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
`;

// Styled span components for animation
const Span = styled.span`
  position: absolute;
  left: 0;
  width: 32px;
  height: 6px;
  background: #2c4766;
  border-radius: 8px;
  transform-origin: 128px;
  transform: scale(2.2) rotate(calc(var(--i) * (360deg / 50)));
  animation: ${animateBlink} 3s linear infinite;
  animation-delay: calc(var(--i) * (3s / 50));
`;

// Login Component
const Login = ({ setSession }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    const bodyFormData = new FormData();
    bodyFormData.append("username", username);
    bodyFormData.append("password", password);

    try {
      const response = await axios({
        method: "post",
        url: "http://localhost:5000/login",
        data: bodyFormData,
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (response.data.role === 'admin') {
        setSession({ username: response.data.username, role: response.data.role, adminId: response.data.admin_id });
      } else {
        setSession({ username: response.data.username, role: response.data.role, teacherId: response.data.teacher_id });
      }
      console.log("Response headers:", response.headers);
      console.log("Response data:", response.data);
    } catch (error) {
      console.error("There was an error!", error);
      alert('Invalid credentials');
    }
  }

  return (
    <Container>
      <GlobalStyle />
      <LoginBox>
        <Title>Login Page</Title>
        <Form onSubmit={handleSubmit}>
          <InputBox>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Label>Username</Label>
          </InputBox>
          <InputBox>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Label>Password</Label>
          </InputBox>
          <ForgotPass>
            {/* <a href="#">Forgot Password?</a> */}
          </ForgotPass>
          <Button type="submit">Login</Button>
          <SignupLink>
            {/* <p>Don't have an account? <a href="#">Sign Up</a></p> */}
          </SignupLink>
        </Form>
      </LoginBox>
      {Array.from({ length: 50 }).map((_, i) => (
        <Span key={i} style={{ '--i': i }} />
      ))}
    </Container>
  );
};

export default Login;

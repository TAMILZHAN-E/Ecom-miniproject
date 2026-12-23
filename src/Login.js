
import React from 'react'
import './Login.css'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const Login = () => {
  return (
    <div className="login-container">

      <Box className="login-box">

        <Typography variant="h4">
          Login
        </Typography>

        <Typography className="welcome-text">
          Welcome Back!
        </Typography>

        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          margin="normal"
        />

        <TextField
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          margin="normal"
        />

        <Button
          variant="contained"
          fullWidth
          className="login-btn"
        >
          Login
        </Button>

        <Typography className="register-text">
          Don't have an account? <a href="/register">Register</a>
        </Typography>

      </Box>

    </div>
  )
}

export default Login

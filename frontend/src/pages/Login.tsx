import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Container,
  FormControlLabel,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  return (

    <Container maxWidth="sm">

      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >

        <Card
          sx={{
            width: "100%",
            borderRadius: 4,
            boxShadow: 10,
          }}
        >

          <CardContent sx={{ p: 5 }}>

            <Typography
              variant="h4"
              textAlign="center"
              fontWeight="bold"
              color="primary"
            >
              ☁ CloudSentinel AI
            </Typography>

            <Typography
              textAlign="center"
              color="text.secondary"
              sx={{ mb: 4 }}
            >
              Enterprise Cloud Monitoring Platform
            </Typography>

            <TextField
              fullWidth
              label="Email"
              margin="normal"
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              margin="normal"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">

                    <IconButton
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >

                      {showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}

                    </IconButton>

                  </InputAdornment>
                ),
              }}
            />

            <FormControlLabel
              control={<Checkbox />}
              label="Remember Me"
            />

            <Typography
              textAlign="right"
              color="primary"
              sx={{
                cursor: "pointer",
                mb: 2,
              }}
            >
              Forgot Password?
            </Typography>

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                py: 1.5,
              }}
            >
              Login
            </Button>

            <Typography
              textAlign="center"
              sx={{
                mt: 3,
                color: "green",
              }}
            >
              🟢 Backend Connected
            </Typography>

          </CardContent>

        </Card>

      </Box>

    </Container>

  );
}

export default Login;
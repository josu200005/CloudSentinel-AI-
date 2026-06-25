import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
} from "@mui/material";

function Register() {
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
                fontWeight="bold"
                color="primary"
                sx={{ textAlign: "center" }}>

              ☁ CloudSentinel AI
            </Typography>

            <Typography
                color="text.secondary"
                sx={{
                    textAlign: "center",
                    mb: 4,
    }}
>
              Create your account
            </Typography>

            <TextField
              fullWidth
              label="Full Name"
              margin="normal"
            />

            <TextField
              fullWidth
              label="Email"
              margin="normal"
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
            />

            <TextField
              fullWidth
              label="Confirm Password"
              type="password"
              margin="normal"
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mt: 3,
                py: 1.5,
              }}
            >
              Register
            </Button>

          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}

export default Register;
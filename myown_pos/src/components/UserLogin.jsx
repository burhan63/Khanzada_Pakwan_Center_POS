import React, { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    Container,
    FormControlLabel,
    Link,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";

function LoginComponent() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ email, password });
    };

    return (
        <Box
            sx={{
                width: "100vw",
                height: "100vh",
                minHeight: "100svh", // mobile safe
                background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden"
            }}
        >
            <Container maxWidth="xs">
                {/* Logo + Text */}
                <Box textAlign="center" sx={{ mb: 3 }}>
                    <Box
                        sx={{
                            width: 70,
                            height: 70,
                            mx: "auto",
                            mb: 1.5,
                            borderRadius: "50%",
                            backgroundColor: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
                        }}
                    >
                        <RestaurantIcon sx={{ fontSize: 36, color: "primary.main" }} />
                    </Box>

                    <Typography
                        variant="h5"
                        sx={{ fontWeight: 700, color: "#fff" }}
                    >
                        Khanzada Pakwan Center
                    </Typography>
                </Box>

                {/* Login Card */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        borderRadius: 3,
                        boxShadow: "0 15px 40px rgba(0,0,0,0.15)"
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 3 }}
                    >
                        Sign in
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Email
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="your@email.com"
                            margin="dense"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <Typography variant="body2" sx={{ mt: 2, mb: 0.5 }}>
                            Password
                        </Typography>
                        <TextField
                            fullWidth
                            type="password"
                            placeholder="enter password"
                            margin="dense"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <FormControlLabel
                            control={<Checkbox size="small" />}
                            label="Remember me"
                            sx={{ mt: 1 }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            sx={{
                                mt: 2,
                                py: 1.2,
                                borderRadius: 2,
                                textTransform: "none",
                                fontWeight: 600,
                                background:
                                    "linear-gradient(180deg, #2d2d2d 0%, #000000 100%)",
                                "&:hover": {
                                    background:
                                        "linear-gradient(180deg, #000000 0%, #2d2d2d 100%)"
                                }
                            }}
                            variant="contained"
                        >
                            Login
                        </Button>

                        <Box textAlign="center" sx={{ mt: 2 }}>
                            <Link href="#" underline="hover">
                                Forgot your password?
                            </Link>
                        </Box>

                        {/* <Typography
                            variant="body2"
                            align="center"
                            sx={{ mt: 3 }}
                        >
                            Don’t have an account?{" "}
                            <Link href="/signup" underline="hover">
                                Register
                            </Link>
                        </Typography> */}
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}

export default LoginComponent;

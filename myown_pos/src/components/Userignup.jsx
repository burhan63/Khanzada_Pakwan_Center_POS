import { useState } from "react";
import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
    MenuItem,
    Link
} from "@mui/material";
import RestaurantIcon from "@mui/icons-material/Restaurant";

function SignupComponent() {
    const [username, setusername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmpassword, setconfirmpassword] = useState("");
    const [role, setrole] = useState();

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
                        Sign Up
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Username
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="enter your username"
                            margin="dense"
                            value={username}
                            onChange={(e) => setusername(e.target.value)}
                        />

                        <Typography variant="body2" sx={{ mt: 2, mb: 0.5 }}>
                            email
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="example@example.com"
                            margin="dense"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <Typography variant="body2" sx={{ mt: 2, mb: 0.5 }}>
                            Admin / Other User?
                        </Typography>
                        <TextField
                            select
                            fullWidth
                            margin="dense"
                            label="Select Role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <MenuItem value="admin">Admin</MenuItem>
                            <MenuItem value="user">User</MenuItem>
                        </TextField>


                        <Typography variant="body2" sx={{ mt: 2, mb: 0.5 }}>
                            Password
                        </Typography>
                        <TextField
                            fullWidth
                            type="password"
                            placeholder="enter your password"
                            margin="dense"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <Typography variant="body2" sx={{ mt: 2, mb: 0.5 }}>
                            Confirm Password
                        </Typography>
                        <TextField
                            fullWidth
                            type="password"
                            placeholder="confirm password"
                            margin="dense"
                            value={confirmpassword}
                            onChange={(e) => setconfirmpassword(e.target.value)}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            sx={{
                                mt: 3,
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
                            Register
                        </Button>
                        {/* <Typography
                            variant="body2"
                            align="center"
                            sx={{ mt: 3 }}
                        >
                            You have already an account?{" "}
                            <Link href="/" underline="hover">
                                Login
                            </Link>
                        </Typography> */}


                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}

export default SignupComponent;

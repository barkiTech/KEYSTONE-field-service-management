import { useState, type KeyboardEvent } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

function Login() {
  const { login } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setLoginError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    setLoginError("");

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const data = response.data;
      const token = data.token;

      if (!token) {
        setLoginError("Login succeeded but no token was returned.");
        return;
      }

      await login({
        token,
        role: data.role,
        userId: data.userId,
        customerId: data.customerId,
        engineerId: data.engineerId,
        rememberMe,
      });
    } catch (error: any) {
      console.error("Login failed:", error);

      if (error.response) {
        console.error("Backend response:", error.response.data);

        if (error.response.data?.message) {
          setLoginError(error.response.data.message);
        } else if (typeof error.response.data === "string") {
          setLoginError(error.response.data);
        } else {
          setLoginError(
            `Login failed. Server returned ${error.response.status}.`
          );
        }
      } else {
        console.error("Could not connect to backend.");
        setLoginError("Could not connect to the backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !loading) {
      handleLogin();
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default",
        p: { xs: 2, sm: 3 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 440,
          p: { xs: 3, sm: 4, md: 5 },
          borderRadius: 3,
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "primary.main",
            }}
          >
            KEYSTONE
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.75 }}
          >
            Field Service Management
          </Typography>
        </Box>

        {loginError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {loginError}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Email"
          type="email"
          autoComplete="email"
          margin="normal"
          value={email}
          disabled={loading}
          onChange={(event) => setEmail(event.target.value)}
          onKeyDown={handleKeyDown}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlinedIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          margin="normal"
          value={password}
          disabled={loading}
          onChange={(event) => setPassword(event.target.value)}
          onKeyDown={handleKeyDown}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    edge="end"
                    disabled={loading}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 1,
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={rememberMe}
                disabled={loading}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
            }
            label={
              <Typography variant="body2">Remember me</Typography>
            }
          />
        </Box>

        <Button
          fullWidth
          variant="contained"
          size={isMobile ? "large" : "medium"}
          sx={{ mt: 3, py: 1.25 }}
          disabled={loading}
          onClick={handleLogin}
        >
          {loading ? (
            <CircularProgress color="inherit" size={22} />
          ) : (
            "Sign in"
          )}
        </Button>
      </Paper>
    </Box>
  );
}

export default Login;

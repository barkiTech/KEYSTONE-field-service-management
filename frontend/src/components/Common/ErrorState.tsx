import { Alert, type AlertProps } from "@mui/material";

interface ErrorStateProps {
  message: string;
  severity?: AlertProps["severity"];
  onClose?: () => void;
}

function ErrorState({
  message,
  severity = "error",
  onClose,
}: ErrorStateProps) {
  return (
    <Alert
      severity={severity}
      role="alert"
      sx={{ mb: 2 }}
      onClose={onClose}
    >
      {message}
    </Alert>
  );
}

export default ErrorState;

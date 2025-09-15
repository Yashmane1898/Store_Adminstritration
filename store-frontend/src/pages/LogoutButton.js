import React from "react";
import { Button } from "@mui/material";

const LogoutButton = () => {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <Button variant="outlined" color="error" onClick={handleLogout} sx={{ mt: 3 }}>
      Logout
    </Button>
  );
};

export default LogoutButton;

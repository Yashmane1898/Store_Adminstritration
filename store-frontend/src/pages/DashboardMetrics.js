import React, { useEffect, useState } from "react";
import { Grid, Paper, Typography } from "@mui/material";
import axios from "axios";

const DashboardMetrics = () => {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/stats")
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {["Users", "Stores", "Ratings"].map((label, i) => (
        <Grid item xs={4} key={i}>
          <Paper sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="h6">{label}</Typography>
            <Typography variant="h4">
              {i === 0 ? stats.users : i === 1 ? stats.stores : stats.ratings}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default DashboardMetrics;

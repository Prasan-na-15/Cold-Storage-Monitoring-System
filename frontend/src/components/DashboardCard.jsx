import { Card, CardContent, Typography } from "@mui/material";

function DashboardCard({ icon, title, value, color }) {
  return (
    <Card
      sx={{
        width: 220,
        height: 150,
        borderRadius: 4,
        boxShadow: 5,
        borderTop: `6px solid ${color}`,
        transition: "0.3s",
        cursor: "pointer",

        "&:hover": {
          transform: "scale(1.05)",
          boxShadow: 10,
        },
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <Typography
          sx={{
            fontSize: 40,
            marginBottom: 1,
          }}
        >
          {icon}
        </Typography>

        <Typography
          variant="subtitle1"
          color="text.secondary"
          sx={{
            fontWeight: "bold",
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="h5"
          sx={{
            marginTop: 1,
            fontWeight: "bold",
          }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default DashboardCard;
import {
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

function PredictionCard({ prediction }) {
  const getRiskColor = () => {
    switch (prediction.riskLevel) {
      case "LOW":
        return "success";
      case "MEDIUM":
        return "warning";
      case "HIGH":
        return "error";
      default:
        return "default";
    }
  };

  const getAIAnalysis = () => {
    let analysis = `The current storage conditions indicate a ${prediction.riskLevel} spoilage risk for ${prediction.product}. `;

    if (prediction.temperature > 4)
      analysis += "Temperature is above the recommended level. ";

    if (prediction.humidity > 85)
      analysis += "Humidity is higher than the ideal range. ";

    if (prediction.doorStatus === "Open")
      analysis += "The storage door is currently open, which may affect cooling efficiency. ";

    analysis += "Immediate corrective action is recommended.";

    return analysis;
  };

  return (
    <Card
      sx={{
        mt: 4,
        borderRadius: 4,
        boxShadow: 6,
      }}
    >
      <CardContent>

        <Typography variant="h5" fontWeight="bold">
          🤖 AI Prediction
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1">
          Spoilage Risk
        </Typography>

        <LinearProgress
          variant="determinate"
          value={prediction.spoilageRisk}
          color={getRiskColor()}
          sx={{
            height: 12,
            borderRadius: 5,
            mt: 1,
            mb: 2,
          }}
        />

        <Typography variant="h6">
          {prediction.spoilageRisk}%
        </Typography>

        <Box mt={2}>
          <Typography variant="subtitle1">
            Risk Level
          </Typography>

          <Chip
            label={prediction.riskLevel}
            color={getRiskColor()}
            sx={{
              mt: 1,
              fontWeight: "bold",
              fontSize: 16,
            }}
          />
        </Box>

        <Box mt={3}>
          <Typography variant="subtitle1">
            Remaining Shelf Life
          </Typography>

          <Typography variant="h6">
            {prediction.remainingShelfLife} Hours
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography
          variant="h6"
          fontWeight="bold"
        >
          🤖 AI Analysis
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "#555",
            lineHeight: 1.8,
          }}
        >
          {getAIAnalysis()}
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography
          variant="h6"
          fontWeight="bold"
        >
          Recommendations
        </Typography>

        <List>

          {prediction.recommendations.map((item, index) => (

            <ListItem key={index}>

              <ListItemIcon>
                <CheckCircleIcon color="success" />
              </ListItemIcon>

              <ListItemText primary={item} />

            </ListItem>

          ))}

        </List>

      </CardContent>
    </Card>
  );
}

export default PredictionCard;
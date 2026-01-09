import { LoadingButton } from "@mui/lab";
import { Box, Container, TextField, Typography } from "@mui/material";
import { useState } from "react";

const API_WHEATHER = `https://api.weatherapi.com/v1/current.json?key=${
  import.meta.env.VITE_API_KEY
}&q=`;
export default function App() {
  const [city, setCity] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState({
    error: false,
    message: "",
  });

  const [weather, setWeather] = useState({
    city: "",
    country: "",
    temp: "",
    condition: "",
    icon: "",
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError({
      error: false,
      message: "",
    });
    try {
      if (city.trim().length === 0)
        throw { message: "El nombre de la ciudad es obligatorio" };
      const response = await fetch(`${API_WHEATHER}${city}`);
      if (!response.ok) throw { message: "La ciudad no fue encontrada" };
      const data = await response.json();
      if (!data) throw { message: "La ciudad no fue encontrada" };
      setWeather({
        city: data.location.name,
        country: data.location.country,
        temp: data.current.temp_c,
        condition: data.current.condition.text,
        icon: data.current.condition.icon,
      });
      console.log(data);
    } catch (error) {
      setError({
        error: true,
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        mt: "2",
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        align="center"
        gutterBottom
      >
        Weather App!
      </Typography>
      <Box
        sx={{ display: "grid", grap: 2 }}
        component={"form"}
        autoComplete="off"
        onSubmit={onSubmit}
      >
        <TextField
          id="city"
          label="Ciudad"
          variant="outlined"
          size="small"
          required={true}
          fullWidth
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={error.error}
          helperText={error.message}
        />
        <LoadingButton
          type="submit"
          variant="contained"
          loading={loading}
          loadingIndicator="Buscando..."
        >
          Buscar
        </LoadingButton>
      </Box>
      {weather.city && (
        <Box
          sx={{
            mt: 4,
            textAlign: "center",
            display: "grid",
            gap: 2,
          }}
        >
          <Typography
            variant="h4"
            component="h2"
          >
            {weather.city}, {weather.country}
          </Typography>
          <Box>
            <img
              src={weather.icon}
              alt={weather.condition}
              sx={{ margin: "0 auto" }}
            />
          </Box>

          <Typography
            variant="h5"
            component="h3"
          >
            {weather.temp} °C 
          </Typography>
          <Typography
            variant="h6"
            component="h4"
          >
            {weather.condition}
          </Typography>
        </Box>
      )}

      <Typography
        textAlign={"center"}
        sx={{ mt: 2, fontSize: "14px" }}
      >
        Powered by:{""}
        <a
          href="https://www.weatherapi.com/"
          title="Weather API"
        >
          Weather API
        </a>
      </Typography>
    </Container>
  );
}

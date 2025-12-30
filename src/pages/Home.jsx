import axios from "axios";
import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  return (
    <Grid container spacing={2} sx={{ padding: 2 }}>
      {products.map((item) => (
        <Grid item xs={12} sm={6} md={3} key={item.id}>
          <Card sx={{ height: "100%" }}>
            <CardMedia
              component="img"
              height="200"
              image={item.image}
              sx={{ objectFit: "contain", padding: 2 }}
            />
            <CardContent>
              <Typography variant="body1" noWrap>
                {item.title}
              </Typography>
              <Typography color="error" fontWeight="bold">
                ${item.price}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                component={Link}
                to={`/product/${item.id}`}
              >
                Xem chi tiết
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Home;

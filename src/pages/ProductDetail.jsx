import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Grid,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  const addToCart = () => {
    setCart([...cart, product]);
  };

  if (!product) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <Grid container spacing={4} sx={{ padding: 4 }}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardMedia
            component="img"
            image={product.image}
            sx={{ height: 400, objectFit: "contain", padding: 2 }}
          />
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ padding: 2 }}>
          <CardContent>
            <Typography variant="h6">{product.title}</Typography>
            <Typography color="error" variant="h5" fontWeight="bold">
              ${product.price}
            </Typography>
            <Typography sx={{ marginY: 2 }}>
              {product.description}
            </Typography>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#ee4d2d" }}
              onClick={addToCart}
            >
              Thêm vào giỏ hàng
            </Button>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ProductDetail;

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ height: "100%" }}>
      <Box sx={{ p: 2 }}>
        <CardMedia
          component="img"
          image={product.image}
          sx={{ height: 160, objectFit: "contain" }}
        />
      </Box>

      <CardContent>
        <Typography variant="body1" noWrap>
          {product.title}
        </Typography>

        <Typography
          variant="h6"
          color="primary"
          sx={{ mt: 1 }}
        >
          ${product.price}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 1 }}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          Xem chi tiết
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

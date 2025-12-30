import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
} from "@mui/material";

const Cart = ({ cart, setCart }) => {
  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return <Typography sx={{ padding: 4 }}>Giỏ hàng trống</Typography>;
  }

  return (
    <Grid container spacing={2} sx={{ padding: 2 }}>
      <Grid item xs={12} md={8}>
        {cart.map((item, index) => (
          <Card key={index} sx={{ marginBottom: 2 }}>
            <CardContent
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              <div>
                <Typography>{item.title}</Typography>
                <Typography color="error">${item.price}</Typography>
              </div>
              <Button color="error" onClick={() => removeItem(index)}>
                Xoá
              </Button>
            </CardContent>
          </Card>
        ))}
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Tổng tiền</Typography>
            <Typography color="error" variant="h5">
              ${totalPrice.toFixed(2)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Cart;

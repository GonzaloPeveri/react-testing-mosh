import { Button, Flex, Text } from "@radix-ui/themes";
import { useCart } from "../hooks/useCart";
import { Product } from "../entities";

const QuantitySelector = ({ product }: { product: Product }) => {
  const { getItem, addToCart, removeFromCart, eliminateFromCart } = useCart();

  const cartItem = getItem(product);
  if (!cartItem)
    return <Button onClick={() => addToCart(product)}>Add to Cart</Button>;

  return (
    <Flex gap="3" align="center" role="spinbutton">
      <Button onClick={() => removeFromCart(product)}>-</Button>
      <Text role="status"><span style={{
        width: '20px',
        display: 'block',
        textAlign: 'center'

      }}>{cartItem.quantity}</span></Text>
      <Button onClick={() => addToCart(product)}>+</Button>
      <Button onClick={() => eliminateFromCart(product)}>Remove</Button>
    </Flex>
  );
};

export default QuantitySelector;

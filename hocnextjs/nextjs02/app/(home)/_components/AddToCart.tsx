"use client";

import { toast } from "sonner";
import { MainContext } from "./MainProvider";
import { use, useState } from "react";
import { addToCart, getCartCount } from "../service/cart.servive";
import { useRouter } from "next/navigation";

type Props = {
  product: {
    _id: string;
  };
  checkQuantity?: boolean;
};

export default function AddToCart({ product, checkQuantity = false }: Props) {
  const { setCart } = use(MainContext);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isAdding, setAdding] = useState(false);
  const [qty, setQty] = useState(1);
  const handleAddToCart = async () => {
    setLoading(true);
    setAdding(true);

    const response = await addToCart({
      productId: product._id,
      quantity: qty,
    });

    setLoading(false);

    if (response) {
      toast.success(`Add to cart success`);

      // tính toán lại số lượng
      const quantity = await getCartCount();
      if (quantity) {
        setCart(quantity);
        setQty(1);
      }
    } else {
      toast.error(`Add to cart failed`);
      router.push("/auth/login");
    }
  };
  return (
    <>
      {checkQuantity && (
        <input
          type="number"
          value={qty}
          className="px-3 py-1 outline-0 w-25 border border-[#ddd]"
          onChange={(e) => setQty(Number(e.target.value))}
        />
      )}
      <button onClick={handleAddToCart}>
        {loading ? "Adding..." : "Add to cart"}
      </button>
    </>
  );
}

"use client";

import { use, useState } from "react";
import { getAccessToken } from "../action/auth.action";

import { useRouter } from "next/navigation";
import { MainContext } from "./MainProvider";
import { toast } from "sonner";
import { deleteCart, getCartCount } from "../service/cart.servive";

type Props = {
  productId: string;
};

export default function DeleteCartItem({ productId }: Props) {
  const { setCart } = use(MainContext);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoading(true);

    const response = await deleteCart(productId);

    setLoading(false);
    if (response) {
      toast.success(`Remove to cart success`);

      const quantity = await getCartCount();
      if (quantity) {
        setCart(quantity);
      }
    }

    router.refresh();
  };
  return (
    <div>
      <span onClick={handleDelete}>
        {loading ? "Deleting..." : <>&times;</>}
      </span>
    </div>
  );
}

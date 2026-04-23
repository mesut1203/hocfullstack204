import Image from "next/image";
import { getProduct } from "../../service/product.service";
import AddToCart from "../../_components/AddToCart";

type Props = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({ params }: Props) => {
  const { id } = await params;
  const product = await getProduct(id);
  return {
    title: product.name,
  };
};

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const product = await getProduct(id);
  console.log(product);

  return (
    <div>
      <h1>{product.name}</h1>
      <div className="flex gap-5">
        <div className="w-1/2">
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
          />
          <div className="mt-3 flex">
            {product.gallery.map((item: string, index: number) => (
              <Image
                key={index}
                src={item}
                alt={product.name}
                width={100}
                height={100}
                className="h-25 w-25 cursor-pointer"
              />
            ))}
          </div>
        </div>

        <div className="w-1/2">
          <h1>{product.name}</h1>
          <div className="w-1/2">
            <h1>{product.name}</h1>
            {product.priceDiscount && (
              <p className="text-xl">
                {product.priceDiscount.toLocaleString()} đ
              </p>
            )}
          </div>
          <p>{product.code}</p>
          <p>{product.warranty}</p>
          <p>{product.brand}</p>

          <AddToCart product={product} checkQuantity={true} />
        </div>
      </div>
      <div className="mt-3">
        <h2>Mô tả sản phẩm</h2>
        <p>{product.description}</p>
      </div>
    </div>
  );
}

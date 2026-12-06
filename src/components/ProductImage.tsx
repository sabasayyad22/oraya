import type {Product} from '../../shared/catalog';

/** Use only supplied product photography. Never substitute generated product art. */
export function ProductImage({product, className = '', eager = false}: {product: Product; className?: string; eager?: boolean}) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={`${product.name.join(' ')}, ${product.material}`}
        loading={eager ? undefined : 'lazy'}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center bg-[#e9e4dc] px-6 text-center text-[#202525] ${className}`}>
      <span className="label text-[#687171]">ORAYA · ATELIER</span>
      <span className="display mt-6 text-[clamp(30px,4vw,48px)]">{product.name[0]} <em>{product.name[1]}</em></span>
      <span className="mt-5 max-w-[22ch] text-[11px] leading-5 text-[#687171]">Product photograph to be added</span>
    </div>
  );
}

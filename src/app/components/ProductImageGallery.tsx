import { ImageWithFallback } from "./figma/ImageWithFallback"
import "./ProductImageGallery.css"

export function ProductImageGallery({ images, selected, onSelect, productName }: {
  images: string[]
  selected: number
  onSelect: (index: number) => void
  productName: string
}) {
  return (
    <div className="product-image-gallery" data-product-gallery dir="rtl">
      <div className="product-image-gallery-main" data-product-main-image>
        <ImageWithFallback
          key={images[selected]}
          src={images[selected]}
          alt={`${productName} — تصویر ${(selected + 1).toLocaleString("fa-IR")}`}
          decoding="async"
          className="product-image-gallery-photo"
        />
      </div>
      <div className="product-image-gallery-thumbnails">
        <div className="product-image-gallery-strip" role="group" aria-label="تصاویر محصول">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`نمایش تصویر ${(index + 1).toLocaleString("fa-IR")}`}
              aria-pressed={selected === index}
              onClick={() => onSelect(index)}
              className="product-image-gallery-thumbnail"
            >
              <ImageWithFallback src={src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

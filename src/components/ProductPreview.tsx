import type { Product } from "@/lib/products";

export default function ProductPreview({ product, logo }: { product: Product; logo?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", width: "100%", height: "100%", background: "#111116", color: "white", padding: 86 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 615 }}>
        <div style={{ display: "flex", fontSize: 36, color: "#fb923c" }}>DotCloudShop</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.06, marginTop: 42, marginBottom: 36 }}>
          {logo ? product.name : product.headline + " Virtual Card"}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#dddde7" }}>
          {logo ? "Account options and buying guide" : "Loaded balance and fees"}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 408, height: 265, borderRadius: 32, background: logo ? "#fff" : "linear-gradient(125deg,#f97316,#9a3412)" }}>
        {logo ? <img width={196} height={196} alt={product.provider + " logo"} src={logo} /> :
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72 }}>
            {product.headline}
            <span style={{ fontSize: 26, marginTop: 12 }}>USD balance</span>
          </div>}
      </div>
    </div>
  );
}

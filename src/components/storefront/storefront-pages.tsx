import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Heart, MapPin, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CategoryTile,
  DemoNotice,
  EmptyState,
  PageContainer,
  PageHeading,
  ProductGrid,
  StorefrontShell,
} from "@/components/storefront/storefront-shell";
import { useStorefront } from "@/lib/storefront-context";
import {
  categories,
  formatRupees,
  getCategoryName,
  getProduct,
  products,
  text,
  type Locale,
  type StoreProduct,
} from "@/lib/store-data";
import { storefrontHead } from "@/lib/storefront-meta";

const local = (locale: Locale, english: string, tamil: string) =>
  locale === "ta" ? tamil : english;

function StorePage({ children }: { children: ReactNode }) {
  return <StorefrontShell>{children}</StorefrontShell>;
}

export function HomePage() {
  const { locale } = useStorefront();
  const featured = products.filter((product) => product.featured).slice(0, 4);
  return (
    <StorePage>
      <section className="storefront-hero text-primary-foreground">
        <div className="mx-auto flex min-h-[390px] max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-xl py-6">
            <p className="mb-4 text-sm font-medium">{text(locale, "welcome")}</p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {text(locale, "heroTitle")}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 opacity-90">
              {text(locale, "heroBody")}
            </p>
            <Button
              asChild
              className="mt-7 rounded-sm bg-background text-foreground hover:bg-background/90"
            >
              <Link to="/shop">{text(locale, "shopNow")}</Link>
            </Button>
          </div>
        </div>
      </section>
      <PageContainer>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase text-accent-foreground">
              {text(locale, "categories")}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">{text(locale, "categoryHeading")}</h2>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/shop">{text(locale, "viewAll")}</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.slice(0, 5).map((category) => (
            <CategoryTile key={category.slug} {...category} />
          ))}
        </div>
        <section className="mt-14 border-t border-border pt-10">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-accent-foreground">
                {text(locale, "featuredCollection")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold">{text(locale, "featuredHeading")}</h2>
            </div>
            <Button asChild variant="outline" size="sm" className="rounded-sm">
              <Link to="/shop">{text(locale, "allProducts")}</Link>
            </Button>
          </div>
          <ProductGrid items={featured} showCategory />
        </section>
        <div className="mt-12 grid gap-8 border-t border-border py-9 sm:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold">{text(locale, "whyShop")}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              {text(locale, "whyBody")}
            </p>
          </div>
          <div className="sm:border-l sm:border-border sm:pl-8">
            <h2 className="text-lg font-semibold">{text(locale, "visitNote")}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {text(locale, "locationPlaceholder")}
            </p>
          </div>
        </div>
      </PageContainer>
    </StorePage>
  );
}

export function ShopPage({
  query,
  category,
}: {
  query: string | undefined;
  category: string | undefined;
}) {
  const { locale } = useStorefront();
  const [search, setSearch] = useState(query ?? "");
  const [selectedCategory, setSelectedCategory] = useState(category ?? "");
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("featured");

  const filtered = products.filter((product) => {
    const searchText =
      `${product.name} ${product.tamilName} ${product.brand} ${product.category}`.toLocaleLowerCase();
    return (
      (!search.trim() || searchText.includes(search.trim().toLocaleLowerCase())) &&
      (!selectedCategory || product.category === selectedCategory) &&
      (!brand || product.brand === brand)
    );
  });
  const visible = [...filtered];
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  if (sort === "newest")
    visible.sort((a, b) => Number(Boolean(b.newest)) - Number(Boolean(a.newest)));

  return (
    <StorePage>
      <PageContainer>
        <PageHeading
          eyebrow={text(locale, "shop")}
          title={text(locale, "allProducts")}
          description={text(locale, "demoDisclaimer")}
        />
        <div className="mb-7 grid gap-3 border-b border-border pb-6 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            aria-label={text(locale, "searchPlaceholder")}
            placeholder={text(locale, "searchPlaceholder")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            aria-label={text(locale, "category")}
            className="h-10 border border-input bg-background px-3 text-sm text-foreground"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="">
              {text(locale, "category")}: {local(locale, "All", "அனைத்தும்")}
            </option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {locale === "ta" ? item.tamilName : item.name}
              </option>
            ))}
          </select>
          <select
            aria-label={text(locale, "brand")}
            className="h-10 border border-input bg-background px-3 text-sm text-foreground"
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          >
            <option value="">
              {text(locale, "brand")}: {local(locale, "All", "அனைத்தும்")}
            </option>
            {[...new Set(products.map((product) => product.brand))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            aria-label={text(locale, "sortBy")}
            className="h-10 border border-input bg-background px-3 text-sm text-foreground"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">{text(locale, "relevance")}</option>
            <option value="low">{text(locale, "priceLowHigh")}</option>
            <option value="high">{text(locale, "priceHighLow")}</option>
            <option value="newest">{text(locale, "newest")}</option>
          </select>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          {visible.length} {text(locale, "results")}
        </p>
        {visible.length ? (
          <ProductGrid items={visible} showCategory />
        ) : (
          <EmptyState
            title={text(locale, "noResults")}
            description={text(locale, "demoDisclaimer")}
          />
        )}
      </PageContainer>
    </StorePage>
  );
}

export function ProductPage({ slug }: { slug: string }) {
  const { locale, addToCart, reserveProduct, toggleWishlist, wishlist } = useStorefront();
  const [quantity, setQuantity] = useState(1);
  const product = getProduct(slug);
  if (!product) {
    return (
      <StorePage>
        <PageContainer>
          <EmptyState
            title={local(locale, "Product not found", "பொருள் கிடைக்கவில்லை")}
            description={text(locale, "noResults")}
            action={
              <Button asChild>
                <Link to="/shop">{text(locale, "allProducts")}</Link>
              </Button>
            }
          />
        </PageContainer>
      </StorePage>
    );
  }
  const name = locale === "ta" ? product.tamilName : product.name;
  const saved = wishlist.includes(product.id);
  const reserve = () => {
    reserveProduct(product.id);
    toast.success(text(locale, "reserveConfirm"));
  };
  return (
    <StorePage>
      <PageContainer>
        <div className="mb-6 text-sm text-muted-foreground">
          <Link to="/shop" className="hover:text-foreground">
            {text(locale, "allProducts")}
          </Link>
          <span className="px-2">/</span>
          {getCategoryName(locale, product.category)}
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square max-h-[620px] overflow-hidden bg-secondary/35">
            <img src={product.image} alt={name} className="h-full w-full object-contain p-8" />
            {product.compareAtPrice && (
              <Badge className="absolute left-4 top-4 rounded-sm bg-accent text-accent-foreground">
                {text(locale, "offer")}
              </Badge>
            )}
          </div>
          <div className="py-2">
            <p className="text-sm text-muted-foreground">
              {product.brand} · {getCategoryName(locale, product.category)}
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight">{name}</h1>
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-semibold">{formatRupees(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-muted-foreground line-through">
                  {formatRupees(product.compareAtPrice)}
                </span>
              )}
            </div>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              {locale === "ta" ? product.tamilDescription : product.description}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              {product.stock === "limited"
                ? text(locale, "stockLimited")
                : text(locale, "stockAvailable")}
            </p>
            <DemoNotice>{text(locale, "branchNote")}</DemoNotice>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex h-10 items-center border border-input">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={local(locale, "Decrease quantity", "அளவைக் குறை")}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <ArrowDown />
                </Button>
                <span className="min-w-10 text-center text-sm" aria-live="polite">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={local(locale, "Increase quantity", "அளவை அதிகரி")}
                  onClick={() => setQuantity((value) => value + 1)}
                >
                  <ArrowUp />
                </Button>
              </div>
              <Button
                className="rounded-sm"
                onClick={() => {
                  addToCart(product.id, quantity);
                  toast.success(text(locale, "added"));
                }}
              >
                <ShoppingBag />
                {text(locale, "addToCart")}
              </Button>
              <Button
                variant="outline"
                className="rounded-sm"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  saved
                    ? local(locale, "Remove from wishlist", "விருப்பத்திலிருந்து நீக்கு")
                    : text(locale, "saveItem")
                }
              >
                <Heart className={saved ? "fill-current" : ""} />
                {saved ? text(locale, "saved") : text(locale, "saveItem")}
              </Button>
            </div>
            <Button variant="link" className="mt-2 px-0" onClick={reserve}>
              {text(locale, "reserve")}
            </Button>
            <div className="mt-8 border-t border-border pt-6">
              <h2 className="text-lg font-semibold">{text(locale, "specifications")}</h2>
              <dl className="mt-3 divide-y divide-border">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </PageContainer>
    </StorePage>
  );
}

export function WishlistPage() {
  const { locale, wishlist } = useStorefront();
  const saved = products.filter((product) => wishlist.includes(product.id));
  return (
    <StorePage>
      <PageContainer>
        <PageHeading
          title={text(locale, "wishlist")}
          description={local(locale, "Your saved products", "நீங்கள் சேமித்த பொருட்கள்")}
        />
        {saved.length ? (
          <ProductGrid items={saved} showCategory />
        ) : (
          <EmptyState
            title={text(locale, "emptyWishlist")}
            description={text(locale, "demoDisclaimer")}
            action={
              <Button asChild variant="outline" className="rounded-sm">
                <Link to="/shop">{text(locale, "continueShopping")}</Link>
              </Button>
            }
          />
        )}
      </PageContainer>
    </StorePage>
  );
}

type CartProduct = { product: StoreProduct; quantity: number };

export function CartPage() {
  const { locale, cart, removeFromCart, setCartQuantity } = useStorefront();
  const lines: CartProduct[] = cart.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return (
    <StorePage>
      <PageContainer>
        <PageHeading
          title={text(locale, "yourCart")}
          description={text(locale, "demoDisclaimer")}
        />
        {lines.length === 0 ? (
          <EmptyState
            title={text(locale, "cartEmpty")}
            description={text(locale, "demoDisclaimer")}
            action={
              <Button asChild variant="outline" className="rounded-sm">
                <Link to="/shop">{text(locale, "continueShopping")}</Link>
              </Button>
            }
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="divide-y divide-border border-y border-border">
              {lines.map(({ product, quantity }) => (
                <article
                  key={product.id}
                  className="grid grid-cols-[88px_1fr] gap-4 py-5 sm:grid-cols-[112px_1fr_auto] sm:items-center"
                >
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    className="aspect-square bg-secondary/35"
                  >
                    <img
                      src={product.image}
                      alt={locale === "ta" ? product.tamilName : product.name}
                      className="h-full w-full object-contain p-2"
                    />
                  </Link>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      className="mt-1 block font-medium hover:underline"
                    >
                      {locale === "ta" ? product.tamilName : product.name}
                    </Link>
                    <p className="mt-2 text-sm font-semibold">{formatRupees(product.price)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        aria-label={local(locale, "Decrease quantity", "அளவைக் குறை")}
                        onClick={() => setCartQuantity(product.id, quantity - 1)}
                      >
                        <ArrowDown />
                      </Button>
                      <span className="min-w-6 text-center text-sm">{quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8"
                        aria-label={local(locale, "Increase quantity", "அளவை அதிகரி")}
                        onClick={() => setCartQuantity(product.id, quantity + 1)}
                      >
                        <ArrowUp />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-1"
                        onClick={() => removeFromCart(product.id)}
                      >
                        <Trash2 />
                        {text(locale, "remove")}
                      </Button>
                    </div>
                  </div>
                  <p className="col-start-2 text-sm font-semibold sm:col-start-auto">
                    {formatRupees(product.price * quantity)}
                  </p>
                </article>
              ))}
            </div>
            <aside className="h-fit border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6">
              <div className="flex justify-between text-sm">
                <span>{text(locale, "subtotal")}</span>
                <span className="font-semibold">{formatRupees(subtotal)}</span>
              </div>
              <div className="mt-3 flex justify-between text-base font-semibold">
                <span>{text(locale, "estimatedTotal")}</span>
                <span>{formatRupees(subtotal)}</span>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                {text(locale, "demoTotalNote")}
              </p>
              <Button asChild className="mt-5 w-full rounded-sm">
                <Link to="/checkout">{text(locale, "checkout")}</Link>
              </Button>
            </aside>
          </div>
        )}
      </PageContainer>
    </StorePage>
  );
}

export function CheckoutPage() {
  const { locale, cart, user, savedAddresses, placeOrder } = useStorefront();
  const navigate = useNavigate({ from: "/checkout" });
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("pickup");
  const [address, setAddress] = useState(savedAddresses[0] ?? "");
  const lines = cart.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || lines.length === 0) return;
    const order = placeOrder({
      total: subtotal,
      fulfillment,
      address: fulfillment === "delivery" ? address.trim() : "Store pickup",
      payment: "Pay on delivery · demo only",
    });
    if (order) void navigate({ to: "/order-confirmation" });
  }

  return (
    <StorePage>
      <PageContainer>
        <PageHeading
          title={text(locale, "checkout")}
          description={text(locale, "demoDisclaimer")}
        />
        {lines.length === 0 ? (
          <EmptyState
            title={text(locale, "cartEmpty")}
            description={text(locale, "demoTotalNote")}
            action={
              <Button asChild>
                <Link to="/shop">{text(locale, "continueShopping")}</Link>
              </Button>
            }
          />
        ) : !user ? (
          <div className="max-w-2xl border-l-2 border-accent bg-secondary/45 px-5 py-5">
            <p className="text-sm leading-6">{text(locale, "loginRequired")}</p>
            <Button asChild className="mt-4 rounded-sm">
              <Link to="/account">{text(locale, "signIn")}</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={submitOrder} className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <div className="space-y-7">
              <fieldset>
                <legend className="text-lg font-semibold">{text(locale, "fulfillment")}</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {(["pickup", "delivery"] as const).map((value) => (
                    <label
                      key={value}
                      className={`flex cursor-pointer items-start gap-3 border p-4 ${fulfillment === value ? "border-primary bg-secondary/45" : "border-border"}`}
                    >
                      <input
                        type="radio"
                        name="fulfillment"
                        value={value}
                        checked={fulfillment === value}
                        onChange={() => setFulfillment(value)}
                        className="mt-1 accent-primary"
                      />
                      <span className="text-sm leading-6">{text(locale, value)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {fulfillment === "delivery" && (
                <label className="block max-w-xl text-sm font-medium">
                  {text(locale, "deliveryAddress")}
                  <Input
                    className="mt-2"
                    required
                    value={address}
                    placeholder={text(locale, "addressPlaceholder")}
                    onChange={(event) => setAddress(event.target.value)}
                  />
                </label>
              )}
              <div className="border-t border-border pt-5">
                <h2 className="text-lg font-semibold">{text(locale, "paymentMethod")}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {text(locale, "payOnDelivery")}
                </p>
                <DemoNotice>{text(locale, "demoPayment")}</DemoNotice>
              </div>
            </div>
            <aside className="h-fit border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6">
              <h2 className="text-lg font-semibold">{text(locale, "yourCart")}</h2>
              {lines.map(({ product, quantity }) => (
                <div key={product.id} className="mt-3 flex justify-between gap-3 text-sm">
                  <span className="line-clamp-2">
                    {locale === "ta" ? product.tamilName : product.name} × {quantity}
                  </span>
                  <span className="shrink-0">{formatRupees(product.price * quantity)}</span>
                </div>
              ))}
              <div className="mt-5 flex justify-between border-t border-border pt-4 font-semibold">
                <span>{text(locale, "estimatedTotal")}</span>
                <span>{formatRupees(subtotal)}</span>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                {text(locale, "demoTotalNote")}
              </p>
              <Button type="submit" className="mt-5 w-full rounded-sm">
                {text(locale, "placeOrder")}
              </Button>
            </aside>
          </form>
        )}
      </PageContainer>
    </StorePage>
  );
}

export function OrderConfirmationPage() {
  const { locale, orders } = useStorefront();
  const order = orders[0];
  return (
    <StorePage>
      <PageContainer>
        {order ? (
          <div className="mx-auto max-w-2xl border-y border-border py-12 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-secondary text-foreground">
              <ShoppingBag className="size-5" />
            </span>
            <h1 className="mt-5 text-3xl font-semibold">{text(locale, "orderPlaced")}</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {text(locale, "orderCode")}:{" "}
              <span className="font-semibold text-foreground">{order.id}</span>
            </p>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              {text(locale, "orderDisclaimer")}
            </p>
            <p className="mt-4 text-xl font-semibold">{formatRupees(order.total)}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline" className="rounded-sm">
                <Link to="/shop">{text(locale, "continueShopping")}</Link>
              </Button>
              <Button asChild className="rounded-sm">
                <Link to="/account">{text(locale, "myAccount")}</Link>
              </Button>
            </div>
          </div>
        ) : (
          <EmptyState
            title={text(locale, "orderPlaced")}
            description={text(locale, "noOrders")}
            action={
              <Button asChild>
                <Link to="/shop">{text(locale, "continueShopping")}</Link>
              </Button>
            }
          />
        )}
      </PageContainer>
    </StorePage>
  );
}

export function AccountPage() {
  const { locale, user, signIn, signOut, orders, reservations, savedAddresses, saveAddress } =
    useStorefront();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  function submitDemoSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    signIn({ name: name.trim(), email: email.trim() });
    toast.success(
      local(locale, "Demo account ready on this device", "இந்தச் சாதனத்தில் மாதிரி கணக்கு தயார்"),
    );
  }
  function addAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!address.trim()) return;
    saveAddress(address.trim());
    setAddress("");
    toast.success(
      local(locale, "Address saved on this device", "இந்தச் சாதனத்தில் முகவரி சேமிக்கப்பட்டது"),
    );
  }
  return (
    <StorePage>
      <PageContainer>
        <PageHeading title={text(locale, "myAccount")} description={text(locale, "demoAuth")} />
        {!user ? (
          <div className="grid gap-10 md:grid-cols-2">
            <form onSubmit={submitDemoSignIn} className="max-w-md space-y-4">
              <h2 className="text-lg font-semibold">{text(locale, "signIn")}</h2>
              <label className="block text-sm font-medium">
                {text(locale, "name")}
                <Input
                  required
                  className="mt-2"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label className="block text-sm font-medium">
                {text(locale, "email")}
                <Input
                  required
                  type="email"
                  className="mt-2"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label className="block text-sm font-medium">
                {text(locale, "password")}
                <Input required type="password" className="mt-2" autoComplete="current-password" />
              </label>
              <Button type="submit" className="rounded-sm">
                {text(locale, "signIn")}
              </Button>
            </form>
            <div className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-8">
              <p className="text-sm leading-6 text-muted-foreground">{text(locale, "demoAuth")}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {text(locale, "resetDemo")}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <section>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                <div>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <h2 className="mt-1 text-xl font-semibold">{user.name}</h2>
                </div>
                <Button variant="outline" className="rounded-sm" onClick={signOut}>
                  {text(locale, "signOut")}
                </Button>
              </div>
              <h3 className="mt-6 font-semibold">{text(locale, "myOrders")}</h3>
              {orders.length ? (
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {orders.map((order) => (
                    <li key={order.id} className="flex justify-between gap-3 py-3 text-sm">
                      <span>
                        {order.id} ·{" "}
                        {new Date(order.placedAt).toLocaleDateString(
                          locale === "ta" ? "ta-IN" : "en-IN",
                        )}
                      </span>
                      <span className="font-semibold">{formatRupees(order.total)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">{text(locale, "noOrders")}</p>
              )}
              <h3 className="mt-7 font-semibold">{text(locale, "reservations")}</h3>
              {reservations.length ? (
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {reservations.map((reservation) => {
                    const product = products.find((item) => item.id === reservation.productId);
                    return (
                      <li key={reservation.id} className="py-3 text-sm">
                        {reservation.id} ·{" "}
                        {product
                          ? locale === "ta"
                            ? product.tamilName
                            : product.name
                          : reservation.productId}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  {text(locale, "noReservations")}
                </p>
              )}
            </section>
            <section className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <h2 className="font-semibold">{text(locale, "savedAddresses")}</h2>
              {savedAddresses.length ? (
                <ul className="mt-3 space-y-2">
                  {savedAddresses.map((saved) => (
                    <li key={saved} className="border border-border px-3 py-2 text-sm">
                      {saved}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  {text(locale, "locationPlaceholder")}
                </p>
              )}
              <form onSubmit={addAddress} className="mt-4 flex max-w-lg gap-2">
                <Input
                  aria-label={text(locale, "deliveryAddress")}
                  placeholder={text(locale, "addressPlaceholder")}
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                />
                <Button type="submit" variant="outline" className="shrink-0 rounded-sm">
                  {local(locale, "Save", "சேமி")}
                </Button>
              </form>
            </section>
          </div>
        )}
      </PageContainer>
    </StorePage>
  );
}

export function AboutPage() {
  const { locale } = useStorefront();
  return (
    <InfoPage
      title={text(locale, "about")}
      description={local(
        locale,
        "Ravi Eversilver Mart is presented here as a customer storefront for kitchenware and home essentials in Karur.",
        "கரூரில் சமையலறை மற்றும் வீட்டு அத்தியாவசியங்களுக்கான வாடிக்கையாளர் கடையாக ரவி எவர்சில்வர் மார்ட் இங்கே வழங்கப்படுகிறது.",
      )}
    >
      <DemoNotice>{text(locale, "demoDisclaimer")}</DemoNotice>
    </InfoPage>
  );
}

export function LocationsPage() {
  const { locale } = useStorefront();
  return (
    <InfoPage title={text(locale, "locations")} description={text(locale, "locationPlaceholder")}>
      <div className="flex items-start gap-3 border-y border-border py-5">
        <MapPin className="mt-0.5 size-5 shrink-0 text-accent-foreground" />
        <p className="text-sm leading-6 text-muted-foreground">
          {text(locale, "contactPlaceholder")}
        </p>
      </div>
    </InfoPage>
  );
}

export function ContactPage() {
  const { locale } = useStorefront();
  const [sent, setSent] = useState(false);
  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    toast.success(text(locale, "inquirySaved"));
  }
  return (
    <InfoPage title={text(locale, "contact")} description={text(locale, "contactPlaceholder")}>
      <form onSubmit={submitInquiry} className="max-w-xl space-y-4">
        <label className="block text-sm font-medium">
          {text(locale, "name")}
          <Input required className="mt-2" />
        </label>
        <label className="block text-sm font-medium">
          {text(locale, "email")}
          <Input required type="email" className="mt-2" />
        </label>
        <label className="block text-sm font-medium">
          {local(locale, "Message", "செய்தி")}
          <textarea
            required
            rows={5}
            className="mt-2 w-full border border-input bg-background px-3 py-2 text-sm text-foreground"
          />
        </label>
        <Button type="submit" className="rounded-sm">
          {text(locale, "sendInquiry")}
        </Button>
        {sent && (
          <p role="status" className="text-sm text-muted-foreground">
            {text(locale, "inquirySaved")}
          </p>
        )}
        <p className="text-xs leading-5 text-muted-foreground">{text(locale, "demoDisclaimer")}</p>
      </form>
    </InfoPage>
  );
}

export function FaqPage() {
  const { locale } = useStorefront();
  const faqs =
    locale === "ta"
      ? [
          [
            "காட்டப்படும் விலைகள் இறுதியானவையா?",
            "இல்லை. விலைகள் எடுத்துக்காட்டுக்காக மட்டுமே; இறுதி விலையை கடையில் உறுதிப்படுத்தவும்.",
          ],
          [
            "நான் ஆன்லைனில் பணம் செலுத்த முடியுமா?",
            "இல்லை. இந்த மாதிரி கடையில் உண்மையான பணம் எதுவும் பெறப்படாது.",
          ],
          [
            "டெலிவரி கிடைக்குமா?",
            "டெலிவரி மற்றும் கடையில் பெறுதல் கோரிக்கைகள் இந்த மாதிரியில் மட்டும்; கடையில் உறுதிப்படுத்தவும்.",
          ],
        ]
      : [
          [
            "Are the prices shown final?",
            "No. Prices are illustrative only; confirm final pricing with the store.",
          ],
          ["Can I pay online?", "No. This demo storefront does not take real payments."],
          [
            "Is delivery available?",
            "Delivery and pickup requests are illustrative only and must be confirmed with the store.",
          ],
        ];
  return (
    <InfoPage title={text(locale, "faq")} description={text(locale, "demoDisclaimer")}>
      <div className="max-w-3xl divide-y divide-border border-y border-border">
        {faqs.map(([question, answer]) => (
          <details key={question} className="py-4">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </InfoPage>
  );
}

export function PrivacyPage() {
  const { locale } = useStorefront();
  return (
    <InfoPage
      title={text(locale, "privacy")}
      description={local(
        locale,
        "No verified store privacy policy has been provided.",
        "உறுதிப்படுத்தப்பட்ட கடை தனியுரிமைக் கொள்கை வழங்கப்படவில்லை.",
      )}
    >
      <DemoNotice>
        {local(
          locale,
          "This demo stores sample cart, wishlist and account details only in this browser. No official store privacy policy has been confirmed.",
          "இந்த மாதிரி கடை கூடை, விருப்பப் பட்டியல் மற்றும் கணக்கு விவரங்களை இந்த உலாவியில் மட்டுமே சேமிக்கிறது. அதிகாரப்பூர்வ கடை தனியுரிமைக் கொள்கை உறுதிப்படுத்தப்படவில்லை.",
        )}
      </DemoNotice>
    </InfoPage>
  );
}

export function TermsPage() {
  const { locale } = useStorefront();
  return (
    <InfoPage
      title={text(locale, "terms")}
      description={local(
        locale,
        "No verified store terms have been provided.",
        "உறுதிப்படுத்தப்பட்ட கடை விதிமுறைகள் வழங்கப்படவில்லை.",
      )}
    >
      <DemoNotice>
        {local(
          locale,
          "All products, prices, stock, reservations and orders shown here are illustrative. No live purchase, reservation or payment is submitted. Official store terms have not been confirmed.",
          "இங்கே காட்டப்படும் பொருட்கள், விலைகள், இருப்பு, முன்பதிவுகள் மற்றும் ஆர்டர்கள் அனைத்தும் எடுத்துக்காட்டுக்காக மட்டுமே. உண்மையான வாங்குதல், முன்பதிவு அல்லது பணம் செலுத்துதல் எதுவும் அனுப்பப்படாது. அதிகாரப்பூர்வ கடை விதிமுறைகள் உறுதிப்படுத்தப்படவில்லை.",
        )}
      </DemoNotice>
    </InfoPage>
  );
}

function InfoPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string | undefined;
  children: ReactNode;
}) {
  return (
    <StorePage>
      <PageContainer>
        <PageHeading title={title} {...(description === undefined ? {} : { description })} />
        <div className="max-w-4xl">{children}</div>
      </PageContainer>
    </StorePage>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import chickenBiriyaniImage from "../images/chickenBiriyani.jpeg";
import grilledFeastImage from "../images/GrilledFeast.png";
import idlyImage from "../images/idly.jpeg";
import puttuImage from "../images/puttu.jpeg";
import vellappamImage from "../images/vellappam.jpeg";

type Category = "Traditional" | "Biriyani" | "Mashwayi";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  prepTime: number;
  vegetarian: boolean;
  image: string;
};

type CartLine = {
  item: MenuItem;
  quantity: number;
};

type SmokeParticle = {
  id: number;
  x: number;
  y: number;
};

function CursorSmoke() {
  const [particles, setParticles] = useState<SmokeParticle[]>([]);
  const lastParticleAt = useRef(0);
  const nextParticleId = useRef(0);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hasFinePointer || prefersReducedMotion) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      const now = performance.now();
      if (event.pointerType !== "mouse" || now - lastParticleAt.current < 75) {
        return;
      }

      lastParticleAt.current = now;
      nextParticleId.current += 1;
      setParticles((current) => [
        ...current.slice(-11),
        { id: nextParticleId.current, x: event.clientX, y: event.clientY },
      ]);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="cursor-smoke-layer" aria-hidden="true">
      {particles.map((particle) => (
        <span
          className="cursor-smoke"
          key={particle.id}
          onAnimationEnd={() =>
            setParticles((current) => current.filter(({ id }) => id !== particle.id))
          }
          style={{ left: particle.x, top: particle.y }}
        />
      ))}
    </div>
  );
}

const menu: MenuItem[] = [
  {
    id: "idli",
    name: "Idli",
    description: "Soft, cloud-light idli with fresh chutney.",
    category: "Traditional",
    price: 60,
    prepTime: 12,
    vegetarian: true,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "button-idli",
    name: "Button Idli",
    description: "Bite-sized idlis, made for sharing.",
    category: "Traditional",
    price: 90,
    prepTime: 14,
    vegetarian: true,
    image: idlyImage.src,
  },
  {
    id: "puttu",
    name: "Puttu",
    description: "Steamed rice and coconut, the Kerala classic.",
    category: "Traditional",
    price: 75,
    prepTime: 15,
    vegetarian: true,
    image: puttuImage.src,
  },
  {
    id: "vellayappam",
    name: "Vellayappam",
    description: "Lacy, tender appam with a gently crisp edge.",
    category: "Traditional",
    price: 80,
    prepTime: 15,
    vegetarian: true,
    image: vellappamImage.src,
  },
  {
    id: "beef-biriyani",
    name: "Beef Biriyani",
    description: "Fragrant dum rice with slow-cooked, spiced beef.",
    category: "Biriyani",
    price: 240,
    prepTime: 25,
    vegetarian: false,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "fish-biriyani",
    name: "Fish Biriyani",
    description: "Aromatic rice layered with delicately spiced fish.",
    category: "Biriyani",
    price: 260,
    prepTime: 25,
    vegetarian: false,
    image:
      "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "chicken-biriyani",
    name: "Chicken Biriyani",
    description: "A celebratory classic, rich in spice and aroma.",
    category: "Biriyani",
    price: 220,
    prepTime: 22,
    vegetarian: false,
    image: chickenBiriyaniImage.src,
  },
  {
    id: "mutton-biriyani",
    name: "Mutton Biriyani",
    description: "Tender mutton and fragrant rice, cooked dum-style.",
    category: "Biriyani",
    price: 290,
    prepTime: 30,
    vegetarian: false,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "beef-mashwayi",
    name: "Beef Mashwayi",
    description: "Smoky, char-grilled beef with a house spice rub.",
    category: "Mashwayi",
    price: 320,
    prepTime: 30,
    vegetarian: false,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "chicken-mashwayi",
    name: "Chicken Mashwayi",
    description: "Juicy grilled chicken, marinated with warm spices.",
    category: "Mashwayi",
    price: 270,
    prepTime: 28,
    vegetarian: false,
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mutton-mashwayi",
    name: "Mutton Mashwayi",
    description: "Slow-marinated mutton with a delicious char.",
    category: "Mashwayi",
    price: 360,
    prepTime: 35,
    vegetarian: false,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = ["All", "Traditional", "Biriyani", "Mashwayi"] as const;
type CategoryFilter = (typeof categories)[number];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const whatsappPhone = "918921633521";

export function OrderMenu() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [isSharingLocation, setIsSharingLocation] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const filteredMenu = useMemo(
    () =>
      activeCategory === "All"
        ? menu
        : menu.filter((item) => item.category === activeCategory),
    [activeCategory],
  );
  const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
  const subtotal = cart.reduce(
    (total, line) => total + line.item.price * line.quantity,
    0,
  );

  function addToCart(item: MenuItem) {
    setCart((current) => {
      const existing = current.find((line) => line.item.id === item.id);
      return existing
        ? current.map((line) =>
            line.item.id === item.id
              ? { ...line, quantity: line.quantity + 1 }
              : line,
          )
        : [...current, { item, quantity: 1 }];
    });
  }

  function changeQuantity(itemId: string, change: number) {
    setCart((current) =>
      current
        .map((line) =>
          line.item.id === itemId
            ? { ...line, quantity: line.quantity + change }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }

  function shareLocationOnWhatsApp() {
    setLocationMessage("");

    if (!window.isSecureContext || !navigator.geolocation) {
      setLocationMessage("Location sharing requires a secure connection and a supported browser.");
      return;
    }

    setIsSharingLocation(true);
    setLocationMessage("Waiting for location permission...");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const mapLink = `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
        const orderLines = cart.map(
          ({ item, quantity }) =>
            `${quantity} x ${item.name} - ${currency.format(item.price * quantity)}`,
        );
        const message =
          cart.length > 0
            ? [
                "Hi TASTORA, I'd like to place this order:",
                ...orderLines,
                `Subtotal: ${currency.format(subtotal)}`,
                `My current location: ${mapLink}`,
                "Please confirm availability and the final total. This is an order request, not a confirmed or paid order.",
              ].join("\n")
            : `Hi TASTORA, here is my current location: ${mapLink}`;
        const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
        setIsSharingLocation(false);
        setLocationMessage("Opening WhatsApp with your order and map link...");
        window.location.assign(whatsappUrl);
      },
      (error) => {
        setIsSharingLocation(false);
        setLocationMessage(
          error.code === 1
            ? "Location permission was denied. Allow location access in your browser and try again."
            : error.code === 3
              ? "Getting your location timed out. Please try again."
              : "Your location is unavailable right now. Please try again.",
        );
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
    );
  }

  return (
    <>
      <CursorSmoke />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="TASTORA home">
          <span className="brand-mark" aria-hidden="true">
            T
          </span>
          <span>
            <span className="brand-name">TASTORA</span>
            <span className="brand-tagline">Taste That Brings You Back</span>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href="#family">Family Packages</a>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="#contact">
            Visit us
          </a>
          <button
            className="bag-button"
            onClick={() => setCartOpen(true)}
            type="button"
            aria-label={`Open bag with ${cartCount} items`}
          >
            Your bag <span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">A little taste of home</span>
            <h1>
              Good Food.
              <br />
              <em>Good Mood.</em>
            </h1>
            <p className="hero-description">
              From a familiar breakfast to a biriyani worth gathering for, every
              plate is made to bring you back.
            </p>
            <div className="hero-buttons">
              <a className="button-primary" href="#menu">
                Explore our menu <span aria-hidden="true">↗</span>
              </a>
              <a className="button-secondary" href="#family">
                Family parcel booking
              </a>
            </div>
            <p className="hero-note">FRESHLY PREPARED · FULL OF FLAVOUR · MADE WITH HEART</p>
          </div>
          <div className="hero-feast-visual">
            <Image
              alt="A platter of grilled meat, seafood, and vegetables"
              className="hero-feast-image"
              loading="eager"
              src={grilledFeastImage}
              unoptimized
            />
            <div className="hero-steam" aria-hidden="true">
              <span className="cursor-smoke hero-food-smoke" />
              <span className="cursor-smoke hero-food-smoke" />
              <span className="cursor-smoke hero-food-smoke" />
              <span className="cursor-smoke hero-food-smoke" />
              <span className="cursor-smoke hero-food-smoke" />
            </div>
          </div>
        </section>

        <section className="highlights" aria-label="What makes us special">
          <div className="highlight">
            <span className="highlight-icon" aria-hidden="true">
              🌿
            </span>
            Traditional favourites
          </div>
          <div className="highlight">
            <span className="highlight-icon" aria-hidden="true">
              ♨
            </span>
            Freshly prepared
          </div>
          <div className="highlight">
            <span className="highlight-icon" aria-hidden="true">
              ✦
            </span>
            A table for everyone
          </div>
        </section>

        <section className="section" id="menu">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Made for your cravings</span>
              <h2>Find your new favourite.</h2>
            </div>
            <p>
              Comforting classics and signature plates, prepared fresh and
              served with a little extra love.
            </p>
          </div>
          <div className="category-tabs" aria-label="Filter menu by category">
            {categories.map((category) => (
              <button
                className={`category-tab${activeCategory === category ? " active" : ""}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            {filteredMenu.map((item) => (
              <article className="menu-card" key={item.id}>
                <div
                  className="menu-photo"
                  role="img"
                  aria-label={item.name}
                  style={{ backgroundImage: `url("${item.image}")` }}
                >
                  <span className="food-tag">
                    {item.vegetarian ? "VEG" : "CHEF'S PICK"}
                  </span>
                </div>
                <div className="menu-card-body">
                  <div className="menu-card-meta">
                    <span>{item.category}</span>
                    <span>{item.prepTime} min</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="menu-card-footer">
                    <span className="price">{currency.format(item.price)}</span>
                    <button
                      className="add-button"
                      onClick={() => addToCart(item)}
                      type="button"
                      aria-label={`Add ${item.name} to bag`}
                    >
                      + Add to bag
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section story-section" id="story">
          <div
            className="story-photo"
            role="img"
            aria-label="A table filled with a shared meal"
          />
          <div className="story-copy">
            <span className="eyebrow">Good food, good mood</span>
            <h2>Made with care. Shared with joy.</h2>
            <p>
              At TASTORA, food is more than what is on the plate. It is the
              aroma that brings everyone to the table and the familiar flavours
              that make a meal feel like home.
            </p>
            <div className="story-points">
              <div className="story-point">
                <span>✦</span> Honest ingredients
              </div>
              <div className="story-point">
                <span>✦</span> Recipes worth keeping
              </div>
              <div className="story-point">
                <span>✦</span> Cooked fresh to order
              </div>
              <div className="story-point">
                <span>✦</span> Always room for one more
              </div>
            </div>
            <a className="text-link" href="#menu">
              Come find your favourite <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="section family-section" id="family">
          <div className="family-copy">
            <span className="eyebrow">Make it a gathering</span>
            <h2>More plates. More memories.</h2>
            <p>
              Planning a family meal? Bring everyone together with a custom
              parcel of the dishes you love. Family parcel booking is coming
              soon — for now, explore the menu and add your favourites to your
              bag.
            </p>
            <a className="button-primary" href="#menu">
              Build your menu <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div
            className="family-photo"
            role="img"
            aria-label="A warm restaurant dining room"
          />
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <a className="brand" href="#home" aria-label="TASTORA home">
          <span className="brand-mark" aria-hidden="true">
            T
          </span>
          <span>
            <span className="brand-name">TASTORA</span>
            <span className="brand-tagline">Taste That Brings You Back</span>
          </span>
        </a>
        <span>Good Food... Good Mood...</span>
        <span>© TASTORA. Made with care.</span>
      </footer>

      {cartOpen && (
        <div
          className="cart-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <section
            className="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <div className="cart-header">
              <h2 id="cart-title">Your bag</h2>
              <button
                className="close-button"
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
              >
                ×
              </button>
            </div>
            <div className="cart-items" aria-live="polite">
              {cart.length === 0 ? (
                <p className="cart-empty">
                  Your bag is waiting for something delicious. Add a favourite
                  from the menu to get started.
                </p>
              ) : (
                cart.map(({ item, quantity }) => (
                  <div className="cart-row" key={item.id}>
                    <div className="cart-row-info">
                      <strong>{item.name}</strong>
                      <span>{currency.format(item.price)} each</span>
                    </div>
                    <div className="quantity-controls">
                      <button
                        className="quantity-button"
                        type="button"
                        aria-label={`Remove one ${item.name}`}
                        onClick={() => changeQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="quantity-value">{quantity}</span>
                      <button
                        className="quantity-button"
                        type="button"
                        aria-label={`Add one ${item.name}`}
                        onClick={() => changeQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="cart-summary">
              <div className="cart-total">
                <span>Subtotal</span>
                <span>{currency.format(subtotal)}</span>
              </div>
              <p className="cart-disclaimer">
                Online checkout and order placement are not connected yet.
                Prices shown are sample menu prices.
              </p>
              <button
                className="location-share-button"
                type="button"
                onClick={shareLocationOnWhatsApp}
                disabled={isSharingLocation}
              >
                {isSharingLocation
                  ? "Getting your location..."
                  : "Share my location on WhatsApp"}
              </button>
              <p
                className="location-share-message"
                role={locationMessage ? "status" : undefined}
              >
                {locationMessage ||
                  "WhatsApp opens with your bag and a map link. Review the message and tap Send."}
              </p>
              <button className="button-primary" type="button" disabled>
                Online ordering coming soon
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

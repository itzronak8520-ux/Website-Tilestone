import { useState, useEffect, useRef } from "react";
import "./App.css";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Royal Beige",
    type: "Tiles",
    size: "120 × 60 cm",
    finish: "Glossy",
    application: "Living Room & Bedroom Floors",
    price: 85,
    stock: 1200,
    description: "Elegant beige tiles suitable for modern homes.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Italian White Marble",
    type: "Marble",
    size: "Slab / Custom Cut",
    finish: "Polished",
    application: "Luxury Foyers & Living Rooms",
    price: 220,
    stock: 450,
    description: "Premium white marble for luxury interiors.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Black Galaxy",
    type: "Granite",
    size: "Slab / Countertop",
    finish: "Mirror Polish",
    application: "Kitchen Countertops & Islands",
    price: 160,
    stock: 800,
    description: "Dark granite with a premium polished surface.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Modern Grey",
    type: "Tiles",
    size: "60 × 60 cm",
    finish: "Matte Anti-Skid",
    application: "Bathrooms & Outdoor Balconies",
    price: 65,
    stock: 2500,
    description: "Modern grey tiles for floor and wall applications.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Carrara White",
    type: "Marble",
    size: "Slab / Custom Cut",
    finish: "Honed Natural",
    application: "Bathroom Walls & Vanities",
    price: 250,
    stock: 300,
    description: "Classic white marble with natural patterns.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Absolute Black",
    type: "Granite",
    size: "Slab / Countertop",
    finish: "Flamed & Brushed",
    application: "Kitchens, Stairs & Outdoor Steps",
    price: 190,
    stock: 950,
    description: "Classic black granite for kitchens and interiors.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56c0a?auto=format&fit=crop&w=800&q=80",
  },
];

const INITIAL_ENQUIRIES = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "9876543210",
    city: "Jaipur",
    product: "Royal Beige",
    quantity: "1200 sq. ft.",
    message: "Need delivery by next week.",
    date: "30/11/2026",
  },
];

const INITIAL_INVOICES = [
  {
    invoiceNo: "INV-2026-101",
    customerName: "Rahul Sharma",
    phone: "9876543210",
    category: "Tiles",
    items: [{ name: "Royal Beige", qty: 500, price: 85 }],
    totalAmount: 42500,
    date: "28/11/2026",
  },
  {
    invoiceNo: "INV-2026-102",
    customerName: "Ananya Verma",
    phone: "9829011223",
    category: "Marble",
    items: [{ name: "Italian White Marble", qty: 320, price: 220 }],
    totalAmount: 70400,
    date: "29/11/2026",
  },
  {
    invoiceNo: "INV-2026-103",
    customerName: "Vikram Rathore",
    phone: "9414055667",
    category: "Granite",
    items: [{ name: "Black Galaxy", qty: 240, price: 160 }],
    totalAmount: 38400,
    date: "30/11/2026",
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [roomLength, setRoomLength] = useState("");
  const [roomWidth, setRoomWidth] = useState("");
  const [unit, setUnit] = useState("feet");
  const [calculatedArea, setCalculatedArea] = useState(null);

  // Feature 9: Invoice Modal States
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState(null);

  // Option A: Persistent Database States (Auto-saved in browser storage + JSON Backup/Sync)
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("tilestone_products_v1");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [customerEnquiries, setCustomerEnquiries] = useState(() => {
    const saved = localStorage.getItem("tilestone_enquiries_v1");
    return saved ? JSON.parse(saved) : INITIAL_ENQUIRIES;
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem("tilestone_invoices_v1");
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [lastSyncedAt, setLastSyncedAt] = useState(() =>
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    localStorage.setItem("tilestone_products_v1", JSON.stringify(products));
    setLastSyncedAt(new Date().toLocaleTimeString());
  }, [products]);

  useEffect(() => {
    localStorage.setItem(
      "tilestone_enquiries_v1",
      JSON.stringify(customerEnquiries)
    );
    setLastSyncedAt(new Date().toLocaleTimeString());
  }, [customerEnquiries]);

  useEffect(() => {
    localStorage.setItem("tilestone_invoices_v1", JSON.stringify(invoices));
    setLastSyncedAt(new Date().toLocaleTimeString());
  }, [invoices]);

  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    phone: "",
    city: "",
    product: "",
    quantity: "",
    message: "",
  });

  const [newProduct, setNewProduct] = useState({
    name: "",
    type: "Tiles",
    size: "",
    finish: "",
    application: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  });

  // Feature 10 & 11: AI Room Visualizer & Laying Pattern States
  const [roomImage, setRoomImage] = useState(
    "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80"
  );
  const [visualizerProductId, setVisualizerProductId] = useState(1);
  const [visualizerSurface, setVisualizerSurface] = useState("floor");
  const [layingPattern, setLayingPattern] = useState("grid");
  const [groutColor, setGroutColor] = useState("#d1d5db");
  const [roomLighting, setRoomLighting] = useState(100);
  const [tileScale, setTileScale] = useState(1);

  // Feature 12 & Option B: QR-Code Tracking & Mobile Camera Scanner States
  const [qrProduct, setQrProduct] = useState(null);
  const [scannedSampleBanner, setScannedSampleBanner] = useState(null);
  const [showMobileScanner, setShowMobileScanner] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [manualSampleId, setManualSampleId] = useState("");
  const videoRef = useRef(null);

  const activeVisualizerProduct =
    products.find((p) => p.id === visualizerProductId) || products[0];

  // Auto-detect QR scan parameter (?sample=ID) on page load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sampleId = params.get("sample");
    if (sampleId) {
      const found = products.find((p) => String(p.id) === String(sampleId));
      if (found) {
        setIsAdminView(false);
        setVisualizerProductId(found.id);
        setSelectedProduct(found);
        setScannedSampleBanner(found);
      }
    }
  }, [products]);

  // Option B: Live Camera Stream for Mobile Showroom QR Scanner
  useEffect(() => {
    let activeStream = null;
    async function startCamera() {
      if (!showMobileScanner) return;
      setCameraError("");
      try {
        activeStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = activeStream;
        }
      } catch (err) {
        setCameraError(
          "Camera access unavailable on this browser. Select or enter a Sample ID below to test scan."
        );
      }
    }
    startCamera();
    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [showMobileScanner]);

  function handleRoomPhotoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRoomImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function launchVisualizerWithProduct(product) {
    setVisualizerProductId(product.id);
    if (product.type === "Marble") {
      setLayingPattern("bookmatch");
    }
    setSelectedProduct(null);
    setIsAdminView(false);
    setTimeout(() => {
      document
        .getElementById("visualizer")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function simulateQrScan(product) {
    setQrProduct(null);
    setShowMobileScanner(false);
    setIsAdminView(false);
    setVisualizerProductId(product.id);
    setSelectedProduct(product);
    setScannedSampleBanner(product);
  }

  function handleManualScanSubmit(e) {
    e.preventDefault();
    const found = products.find(
      (p) =>
        String(p.id) === manualSampleId.trim() ||
        p.name.toLowerCase().includes(manualSampleId.trim().toLowerCase())
    );
    if (!found) {
      alert("Sample ID not found in catalog.");
      return;
    }
    setManualSampleId("");
    simulateQrScan(found);
  }

  // Option A: Export & Reset Database Helpers
  function handleExportDatabase() {
    const payload = {
      exportedAt: new Date().toISOString(),
      products,
      customerEnquiries,
      invoices,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tilestone-pro-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleResetDatabase() {
    if (!window.confirm("Reset catalog, leads, and invoices to default demo data?"))
      return;
    setProducts(INITIAL_PRODUCTS);
    setCustomerEnquiries(INITIAL_ENQUIRIES);
    setInvoices(INITIAL_INVOICES);
    localStorage.removeItem("tilestone_products_v1");
    localStorage.removeItem("tilestone_enquiries_v1");
    localStorage.removeItem("tilestone_invoices_v1");
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.type === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Add product to enquiry cart
  function addToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setSelectedProduct(null);
  }

  function increaseQuantity(id) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeProduct(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  // Add new product from Admin Dashboard
  function handleAddProduct(e) {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert("Please enter product name and price.");
      return;
    }

    const productToAdd = {
      id: Date.now(),
      ...newProduct,
      finish: newProduct.finish || "Standard Finish",
      application: newProduct.application || "Floors & Walls",
      size: newProduct.size || "Standard Size",
      description: newProduct.description || "Premium quality stone surface.",
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock) || 500,
      image:
        newProduct.image ||
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    };

    setProducts([productToAdd, ...products]);

    setNewProduct({
      name: "",
      type: "Tiles",
      size: "",
      finish: "",
      application: "",
      price: "",
      stock: "",
      description: "",
      image: "",
    });

    alert("Product added & synced to database!");
  }

  function handleDeleteProduct(id) {
    setProducts(products.filter((item) => item.id !== id));
  }

  function calculateArea(e) {
    e.preventDefault();
    const length = parseFloat(roomLength);
    const width = parseFloat(roomWidth);

    if (!length || !width || length <= 0 || width <= 0) {
      alert("Please enter valid length and width.");
      return;
    }

    let areaInSqFt = length * width;

    if (unit === "meters") {
      areaInSqFt = length * 3.28084 * (width * 3.28084);
    }

    const totalWithWastage = areaInSqFt * 1.1;

    setCalculatedArea({
      netArea: areaInSqFt.toFixed(2),
      withWastage: totalWithWastage.toFixed(2),
    });
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Send Enquiry and Save to Customer Management
  const sendEnquiry = (e) => {
    e.preventDefault();

    const newLead = {
      id: Date.now(),
      name: enquiryForm.name,
      phone: enquiryForm.phone,
      city: enquiryForm.city,
      product: enquiryForm.product,
      quantity: enquiryForm.quantity || "Not specified",
      message: enquiryForm.message || "No additional notes",
      date: new Date().toLocaleDateString(),
    };

    setCustomerEnquiries([newLead, ...customerEnquiries]);

    const shopWhatsAppNumber = "91XXXXXXXXXX";

    const message = `
TileStone Pro Enquiry

Name: ${enquiryForm.name}
Phone: ${enquiryForm.phone}
City: ${enquiryForm.city}
Product: ${enquiryForm.product}
Quantity: ${enquiryForm.quantity} sq. ft.
Requirements: ${enquiryForm.message}
    `;

    const url = `https://wa.me/${shopWhatsAppNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
    setShowEnquiryForm(false);
    setEnquiryForm({
      name: "",
      phone: "",
      city: "",
      product: "",
      quantity: "",
      message: "",
    });
    setCart([]);
  };

  // Feature 9 + Option C: Generate Tax Invoice & Record Revenue in Analytics
  function generateInvoice(lead) {
    const qtyNum = parseFloat(lead.quantity) || 500;
    const matchedProd = products.find((p) =>
      lead.product.toLowerCase().includes(p.name.toLowerCase())
    );
    const unitPrice = matchedProd ? matchedProd.price : 85;
    const prodCategory = matchedProd ? matchedProd.type : "Tiles";
    const amount = qtyNum * unitPrice;

    const inv = {
      invoiceNo: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      customerName: lead.name,
      phone: lead.phone,
      category: prodCategory,
      items: [{ name: lead.product, qty: qtyNum, price: unitPrice }],
      totalAmount: amount,
      date: lead.date,
    };

    setInvoices([inv, ...invoices]);
    setActiveInvoice(inv);
    setShowInvoiceModal(true);
  }

  // Option C: Live Revenue & Inventory Analytics Calculations
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const avgOrderValue =
    invoices.length > 0 ? Math.round(totalRevenue / invoices.length) : 0;
  const totalStockValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  const revenueByCategory = ["Tiles", "Marble", "Granite"].map((cat) => {
    const catTotal = invoices
      .filter((inv) => inv.category === cat)
      .reduce((sum, inv) => sum + inv.totalAmount, 0);
    return { category: cat, amount: catTotal };
  });
  const maxCategoryRevenue = Math.max(
    1,
    ...revenueByCategory.map((item) => item.amount)
  );

  // Helper to render Laying Pattern & Bookmatch tiles inside Visualizer
  function renderPatternPreview(imgUrl) {
    if (layingPattern === "bookmatch") {
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            width: "100%",
            height: "100%",
            border: `2px solid ${groutColor}`,
          }}
        >
          <div
            style={{
              backgroundImage: `url(${imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            style={{
              backgroundImage: `url(${imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: "scaleX(-1)",
            }}
          />
          <div
            style={{
              backgroundImage: `url(${imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: "scaleY(-1)",
            }}
          />
          <div
            style={{
              backgroundImage: `url(${imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              transform: "scale(-1, -1)",
            }}
          />
        </div>
      );
    }

    const tileCount = layingPattern === "grid" ? 24 : 32;
    const items = Array.from({ length: tileCount });

    if (layingPattern === "herringbone") {
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(
              4,
              Math.round(6 / tileScale)
            )}, 1fr)`,
            gap: "2px",
            backgroundColor: groutColor,
            width: "100%",
            height: "100%",
            padding: "2px",
          }}
        >
          {items.map((_, idx) => (
            <div
              key={idx}
              style={{
                backgroundImage: `url(${imgUrl})`,
                backgroundSize: "180%",
                backgroundPosition: idx % 2 === 0 ? "left top" : "right bottom",
                transform: idx % 2 === 0 ? "skewY(14deg)" : "skewY(-14deg)",
                border: `1px solid ${groutColor}`,
              }}
            />
          ))}
        </div>
      );
    }

    if (layingPattern === "basketweave") {
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(
              4,
              Math.round(6 / tileScale)
            )}, 1fr)`,
            gap: "3px",
            backgroundColor: groutColor,
            width: "100%",
            height: "100%",
            padding: "3px",
          }}
        >
          {items.map((_, idx) => {
            const isHorizontalPair =
              (Math.floor(idx / 6) + (idx % 6)) % 2 === 0;
            return (
              <div
                key={idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: isHorizontalPair ? "1fr" : "1fr 1fr",
                  gridTemplateRows: isHorizontalPair ? "1fr 1fr" : "1fr",
                  gap: "2px",
                  backgroundColor: groutColor,
                }}
              >
                <div
                  style={{
                    backgroundImage: `url(${imgUrl})`,
                    backgroundSize: "cover",
                  }}
                />
                <div
                  style={{
                    backgroundImage: `url(${imgUrl})`,
                    backgroundSize: "cover",
                    transform: "rotate(90deg)",
                  }}
                />
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.max(
            3,
            Math.round(6 / tileScale)
          )}, 1fr)`,
          gap: "2px",
          backgroundColor: groutColor,
          width: "100%",
          height: "100%",
        }}
      >
        {items.map((_, idx) => (
          <div
            key={idx}
            style={{
              backgroundImage: `url(${imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="app">
      {/* SCANNED SAMPLE BANNER */}
      {scannedSampleBanner && (
        <div
          style={{
            background: "#1e3a8a",
            color: "#fff",
            padding: "10px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "14px",
          }}
        >
          <span>
            📱 <strong>Physical Sample Scanned:</strong>{" "}
            {scannedSampleBanner.name} ({scannedSampleBanner.type} · ₹
            {scannedSampleBanner.price}/sq.ft.)
          </span>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => launchVisualizerWithProduct(scannedSampleBanner)}
              style={{
                background: "#f59e0b",
                color: "#111",
                border: "none",
                padding: "5px 12px",
                borderRadius: "4px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Open in AR Room Visualizer
            </button>
            <button
              onClick={() => setScannedSampleBanner(null)}
              style={{
                background: "transparent",
                color: "#fff",
                border: "none",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          TILE<span>STONE</span>
          <small>PRO</small>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#visualizer">AI Visualizer</a>
          <a href="#products">Collections</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {/* Option B: Mobile Showroom QR Scanner Trigger */}
          <button
            onClick={() => setShowMobileScanner(true)}
            style={{
              background: "#111827",
              color: "#fff",
              border: "1px solid #374151",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            📷 Scan Sample
          </button>

          <button
            className="secondary-button"
            style={{ padding: "8px 14px", fontSize: "14px", cursor: "pointer" }}
            onClick={() => setIsAdminView(!isAdminView)}
          >
            {isAdminView ? "← Back to Shop" : "⚙️ Admin Panel"}
          </button>

          {!isAdminView && (
            <button className="cart-button" onClick={() => setShowCart(true)}>
              🛒 Cart ({totalItems})
            </button>
          )}
        </div>
      </nav>

      {isAdminView ? (
        <section
          style={{
            padding: "50px 20px",
            maxWidth: "1150px",
            margin: "0 auto",
            minHeight: "80vh",
          }}
        >
          {/* ADMIN HEADER + OPTION A PERSISTENT DATABASE SYNC BAR */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              marginBottom: "30px",
              background: "#f8fafc",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div>
              <p className="eyebrow">SHOP ERP & ANALYTICS</p>
              <h2 style={{ margin: "4px 0" }}>TileStone Pro — Admin Dashboard</h2>
              <p style={{ color: "#059669", fontSize: "13px", fontWeight: "600" }}>
                ● Database Synced & Auto-Saved (Last update: {lastSyncedAt})
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                onClick={handleExportDatabase}
                style={{
                  background: "#111827",
                  color: "#fff",
                  border: "none",
                  padding: "9px 14px",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                💾 Export JSON Backup
              </button>
              <button
                onClick={handleResetDatabase}
                style={{
                  background: "#fff",
                  color: "#b91c1c",
                  border: "1px solid #fecaca",
                  padding: "9px 14px",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Reset Demo Data
              </button>
            </div>
          </div>

          {/* OPTION C: REVENUE & INVENTORY ANALYTICS SUMMARY CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "6px" }}>
                Total Billed Revenue
              </p>
              <h2 style={{ fontSize: "28px", color: "#059669" }}>
                ₹{totalRevenue.toLocaleString("en-IN")}
              </h2>
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Across {invoices.length} generated invoices
              </span>
            </div>

            <div
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "6px" }}>
                Average Order Value
              </p>
              <h2 style={{ fontSize: "28px", color: "#2563eb" }}>
                ₹{avgOrderValue.toLocaleString("en-IN")}
              </h2>
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Per customer invoice
              </span>
            </div>

            <div
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "6px" }}>
                Warehouse Stock Valuation
              </p>
              <h2 style={{ fontSize: "28px", color: "#111" }}>
                ₹{totalStockValue.toLocaleString("en-IN")}
              </h2>
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                {products.length} active SKUs in stock
              </span>
            </div>

            <div
              style={{
                background: "#fff",
                padding: "22px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "6px" }}>
                Active Customer Leads
              </p>
              <h2 style={{ fontSize: "28px", color: "#d97706" }}>
                {customerEnquiries.length}
              </h2>
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Ready for quotation & billing
              </span>
            </div>
          </div>

          {/* OPTION C: INTERACTIVE REVENUE BY CATEGORY BAR CHART & RECENT INVOICES */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "24px",
              marginBottom: "30px",
            }}
          >
            {/* Category Sales Chart */}
            <div
              style={{
                background: "#fff",
                padding: "24px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h3 style={{ marginBottom: "6px" }}>📊 Revenue by Stone Category</h3>
              <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
                Live sales breakdown updated automatically when new bills are generated.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {revenueByCategory.map((item) => {
                  const pct = Math.round(
                    (item.amount / maxCategoryRevenue) * 100
                  );
                  const barColors = {
                    Tiles: "#2563eb",
                    Marble: "#059669",
                    Granite: "#d97706",
                  };
                  return (
                    <div key={item.category}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "14px",
                          fontWeight: "600",
                          marginBottom: "6px",
                        }}
                      >
                        <span>{item.category}</span>
                        <span>₹{item.amount.toLocaleString("en-IN")}</span>
                      </div>
                      <div
                        style={{
                          width: "100%",
                          height: "12px",
                          background: "#f3f4f6",
                          borderRadius: "999px",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.max(6, pct)}%`,
                            height: "100%",
                            background: barColors[item.category] || "#2563eb",
                            borderRadius: "999px",
                            transition: "width 0.4s ease",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Invoices Log */}
            <div
              style={{
                background: "#fff",
                padding: "24px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h3 style={{ marginBottom: "6px" }}>🧾 Recent Tax Invoices ({invoices.length})</h3>
              <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>
                Click any invoice to view or print PDF receipt.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  maxHeight: "200px",
                  overflowY: "auto",
                }}
              >
                {invoices.map((inv) => (
                  <div
                    key={inv.invoiceNo}
                    onClick={() => {
                      setActiveInvoice(inv);
                      setShowInvoiceModal(true);
                    }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      background: "#f9fafb",
                      border: "1px solid #e5e7eb",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    <div>
                      <strong>{inv.invoiceNo}</strong> · {inv.customerName}
                      <div style={{ fontSize: "12px", color: "#6b7280" }}>
                        {inv.date} · {inv.category}
                      </div>
                    </div>
                    <strong style={{ color: "#059669" }}>
                      ₹{inv.totalAmount.toLocaleString("en-IN")}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CUSTOMER MANAGEMENT LEADS TABLE WITH INVOICE BUTTON */}
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              marginBottom: "30px",
              overflowX: "auto",
            }}
          >
            <h3 style={{ marginBottom: "16px" }}>
              👥 Customer Enquiries & Leads ({customerEnquiries.length})
            </h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead>
                <tr
                  style={{
                    borderBottom: "2px solid #e5e7eb",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  <th style={{ padding: "12px" }}>Date</th>
                  <th style={{ padding: "12px" }}>Customer Name</th>
                  <th style={{ padding: "12px" }}>Phone</th>
                  <th style={{ padding: "12px" }}>City</th>
                  <th style={{ padding: "12px" }}>Product & Quantity</th>
                  <th style={{ padding: "12px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customerEnquiries.map((lead) => (
                  <tr
                    key={lead.id}
                    style={{
                      borderBottom: "1px solid #f3f4f6",
                      fontSize: "14px",
                    }}
                  >
                    <td style={{ padding: "12px", color: "#6b7280" }}>
                      {lead.date}
                    </td>
                    <td style={{ padding: "12px", fontWeight: "600" }}>
                      {lead.name}
                    </td>
                    <td style={{ padding: "12px" }}>
                      <a
                        href={`tel:${lead.phone}`}
                        style={{ color: "#2563eb", textDecoration: "none" }}
                      >
                        {lead.phone}
                      </a>
                    </td>
                    <td style={{ padding: "12px" }}>{lead.city}</td>
                    <td style={{ padding: "12px" }}>
                      {lead.product} ({lead.quantity})
                    </td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => generateInvoice(lead)}
                        style={{
                          background: "#2563eb",
                          color: "#fff",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        📄 Generate Bill
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ADD PRODUCT FORM */}
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              marginBottom: "30px",
            }}
          >
            <h3 style={{ marginBottom: "16px" }}>➕ Add New Product & Stock</h3>
            <form
              onSubmit={handleAddProduct}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "15px",
              }}
            >
              <input
                type="text"
                required
                placeholder="Product Name (e.g., Royal Marquina)"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <select
                value={newProduct.type}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, type: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  background: "#fff",
                }}
              >
                <option value="Tiles">Tiles</option>
                <option value="Granite">Granite</option>
                <option value="Marble">Marble</option>
              </select>

              <input
                type="text"
                placeholder="Size (e.g., 120 × 60 cm)"
                value={newProduct.size}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, size: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="text"
                placeholder="Finish (e.g., Glossy / Polished)"
                value={newProduct.finish}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, finish: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="text"
                placeholder="Application (e.g., Living Room Floor)"
                value={newProduct.application}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, application: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="number"
                required
                placeholder="Price per sq. ft. (₹)"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="number"
                required
                placeholder="Initial Stock (sq. ft.)"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="text"
                placeholder="Image URL (optional Unsplash link)"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  gridColumn: "1 / -1",
                }}
              />

              <button
                type="submit"
                className="primary-button"
                style={{
                  gridColumn: "1 / -1",
                  padding: "12px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Add Product & Sync to Database →
              </button>
            </form>
          </div>

          {/* PRODUCT LIST TABLE WITH QR SAMPLE TAG GENERATOR */}
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              overflowX: "auto",
            }}
          >
            <h3 style={{ marginBottom: "16px" }}>
              Inventory, Stock & Physical QR Sample Tags
            </h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead>
                <tr
                  style={{
                    borderBottom: "2px solid #e5e7eb",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  <th style={{ padding: "12px" }}>Product Name</th>
                  <th style={{ padding: "12px" }}>Category</th>
                  <th style={{ padding: "12px" }}>Size</th>
                  <th style={{ padding: "12px" }}>Price / sq.ft.</th>
                  <th style={{ padding: "12px" }}>Stock</th>
                  <th style={{ padding: "12px" }}>Sample QR</th>
                  <th style={{ padding: "12px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    style={{
                      borderBottom: "1px solid #f3f4f6",
                      fontSize: "14px",
                    }}
                  >
                    <td style={{ padding: "12px", fontWeight: "600" }}>
                      {product.name}
                    </td>
                    <td style={{ padding: "12px" }}>{product.type}</td>
                    <td style={{ padding: "12px" }}>{product.size}</td>
                    <td style={{ padding: "12px", fontWeight: "600" }}>
                      ₹{product.price}
                    </td>
                    <td style={{ padding: "12px" }}>
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: "4px",
                          background:
                            product.stock < 500 ? "#fee2e2" : "#d1fae5",
                          color: product.stock < 500 ? "#b91c1c" : "#065f46",
                          fontWeight: "600",
                          fontSize: "12px",
                        }}
                      >
                        {product.stock} sq. ft.
                      </span>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => setQrProduct(product)}
                        style={{
                          background: "#eef2ff",
                          color: "#3730a3",
                          border: "1px solid #c7d2fe",
                          padding: "6px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        📱 QR Tag
                      </button>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        style={{
                          background: "#fee2e2",
                          color: "#b91c1c",
                          border: "none",
                          padding: "6px 10px",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <>
          {/* HERO */}
          <section className="hero" id="home">
            <div className="hero-content">
              <p className="eyebrow">PREMIUM SURFACES & STONE</p>

              <h1>
                Transform Your Space
                <br />
                With <span>Timeless Design.</span>
              </h1>

              <p className="hero-description">
                Discover premium tiles, granite and marble collections
                designed to bring elegance and beauty to every space.
              </p>

              <div className="hero-buttons">
                <a href="#visualizer" className="primary-button">
                  Try AI Room Visualizer ✨
                </a>

                <a href="#products" className="secondary-button">
                  Explore Collection →
                </a>
              </div>
            </div>
          </section>

          {/* AI TILE VISUALIZER / ROOM SIMULATOR + LAYING PATTERN & BOOKMATCH PREVIEW */}
          <section
            id="visualizer"
            style={{
              padding: "70px 20px",
              background: "#111827",
              color: "#fff",
            }}
          >
            <div style={{ maxWidth: "1150px", margin: "0 auto" }}>
              <div className="section-heading" style={{ color: "#fff" }}>
                <p className="eyebrow" style={{ color: "#f59e0b" }}>
                  AI ROOM SIMULATOR & PATTERN STUDIO
                </p>
                <h2 style={{ color: "#fff" }}>
                  Visualize Surfaces & Laying Patterns in Your Room
                </h2>
                <p style={{ color: "#9ca3af" }}>
                  Upload a photo of your room, test-fit tiles, granite, or marble on floors and walls, and preview Herringbone, Basketweave, or Marble Bookmatching.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "28px",
                  marginTop: "35px",
                  alignItems: "start",
                }}
              >
                {/* LEFT: INTERACTIVE ROOM PREVIEW CANVAS */}
                <div
                  style={{
                    gridColumn: "span 2",
                    background: "#1f2937",
                    borderRadius: "14px",
                    padding: "16px",
                    border: "1px solid #374151",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "460px",
                      borderRadius: "10px",
                      overflow: "hidden",
                      background: "#000",
                    }}
                  >
                    <img
                      src={roomImage}
                      alt="Room Preview"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: `brightness(${roomLighting}%)`,
                      }}
                    />

                    {visualizerSurface === "floor" ? (
                      <div
                        style={{
                          position: "absolute",
                          left: "-15%",
                          right: "-15%",
                          bottom: "-8%",
                          height: "48%",
                          transform: "perspective(520px) rotateX(58deg)",
                          transformOrigin: "bottom center",
                          opacity: 0.88,
                          mixBlendMode: "multiply",
                          boxShadow: "inset 0 25px 50px rgba(0,0,0,0.45)",
                          overflow: "hidden",
                        }}
                      >
                        {renderPatternPreview(activeVisualizerProduct.image)}
                      </div>
                    ) : (
                      <div
                        style={{
                          position: "absolute",
                          top: "6%",
                          left: "14%",
                          right: "14%",
                          height: "52%",
                          opacity: 0.86,
                          mixBlendMode: "multiply",
                          borderRadius: "4px",
                          boxShadow: "inset 0 0 40px rgba(0,0,0,0.4)",
                          overflow: "hidden",
                        }}
                      >
                        {renderPatternPreview(activeVisualizerProduct.image)}
                      </div>
                    )}

                    <div
                      style={{
                        position: "absolute",
                        top: "14px",
                        left: "14px",
                        background: "rgba(17, 24, 39, 0.85)",
                        backdropFilter: "blur(6px)",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        border: "1px solid rgba(255,255,255,0.15)",
                      }}
                    >
                      <strong>{activeVisualizerProduct.name}</strong> ·{" "}
                      <span
                        style={{
                          color: "#fbbf24",
                          textTransform: "capitalize",
                        }}
                      >
                        {visualizerSurface}
                      </span>{" "}
                      ·{" "}
                      <span
                        style={{
                          color: "#60a5fa",
                          textTransform: "capitalize",
                        }}
                      >
                        {layingPattern}
                      </span>
                    </div>
                  </div>

                  {/* Preset Room Switcher + Upload Photo */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      marginTop: "14px",
                    }}
                  >
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {[
                        {
                          label: "Living Room",
                          url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
                        },
                        {
                          label: "Modern Kitchen",
                          url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
                        },
                        {
                          label: "Luxury Bath",
                          url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80",
                        },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          onClick={() => setRoomImage(preset.url)}
                          style={{
                            padding: "7px 12px",
                            borderRadius: "6px",
                            border: "1px solid #4b5563",
                            background:
                              roomImage === preset.url ? "#2563eb" : "#374151",
                            color: "#fff",
                            fontSize: "13px",
                            cursor: "pointer",
                          }}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    <label
                      style={{
                        background: "#f59e0b",
                        color: "#111",
                        padding: "8px 14px",
                        borderRadius: "6px",
                        fontWeight: "600",
                        fontSize: "13px",
                        cursor: "pointer",
                      }}
                    >
                      📷 Upload Your Room Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleRoomPhotoUpload}
                        style={{ display: "none" }}
                      />
                    </label>
                  </div>
                </div>

                {/* RIGHT: VISUALIZER & PATTERN CONTROLS */}
                <div
                  style={{
                    background: "#1f2937",
                    borderRadius: "14px",
                    padding: "22px",
                    border: "1px solid #374151",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        color: "#9ca3af",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      1. SELECT SURFACE TO APPLY
                    </label>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "8px",
                      }}
                    >
                      {["floor", "wall"].map((surface) => (
                        <button
                          key={surface}
                          onClick={() => setVisualizerSurface(surface)}
                          style={{
                            padding: "10px",
                            borderRadius: "6px",
                            border: "1px solid #4b5563",
                            background:
                              visualizerSurface === surface
                                ? "#2563eb"
                                : "#111827",
                            color: "#fff",
                            fontWeight: "600",
                            textTransform: "capitalize",
                            cursor: "pointer",
                          }}
                        >
                          {surface === "floor"
                            ? "⬛ Floor Surface"
                            : "🧱 Feature Wall"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        color: "#9ca3af",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      2. LAYING PATTERN & BOOKMATCH
                    </label>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "8px",
                      }}
                    >
                      {[
                        { id: "grid", label: "Standard Grid" },
                        { id: "herringbone", label: "Herringbone" },
                        { id: "basketweave", label: "Basketweave" },
                        { id: "bookmatch", label: "🦋 Bookmatch Slab" },
                      ].map((pat) => (
                        <button
                          key={pat.id}
                          onClick={() => setLayingPattern(pat.id)}
                          style={{
                            padding: "9px 10px",
                            borderRadius: "6px",
                            border: "1px solid #4b5563",
                            background:
                              layingPattern === pat.id ? "#f59e0b" : "#111827",
                            color: layingPattern === pat.id ? "#111" : "#fff",
                            fontWeight: "600",
                            fontSize: "12px",
                            cursor: "pointer",
                          }}
                        >
                          {pat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        color: "#9ca3af",
                        marginBottom: "8px",
                        fontWeight: "600",
                      }}
                    >
                      3. CHOOSE MATERIAL ({products.length})
                    </label>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "8px",
                        maxHeight: "150px",
                        overflowY: "auto",
                      }}
                    >
                      {products.map((prod) => (
                        <button
                          key={prod.id}
                          onClick={() => setVisualizerProductId(prod.id)}
                          style={{
                            padding: "4px",
                            borderRadius: "6px",
                            border:
                              visualizerProductId === prod.id
                                ? "2px solid #f59e0b"
                                : "1px solid #4b5563",
                            background: "#111827",
                            color: "#fff",
                            cursor: "pointer",
                            textAlign: "center",
                          }}
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            style={{
                              width: "100%",
                              height: "38px",
                              objectFit: "cover",
                              borderRadius: "4px",
                            }}
                          />
                          <div
                            style={{
                              fontSize: "11px",
                              marginTop: "3px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {prod.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "12px",
                          color: "#9ca3af",
                          marginBottom: "4px",
                        }}
                      >
                        Grout Line
                      </label>
                      <div style={{ display: "flex", gap: "6px" }}>
                        {["#ffffff", "#d1d5db", "#6b7280", "#1f2937"].map(
                          (clr) => (
                            <button
                              key={clr}
                              onClick={() => setGroutColor(clr)}
                              style={{
                                width: "22px",
                                height: "22px",
                                borderRadius: "50%",
                                background: clr,
                                border:
                                  groutColor === clr
                                    ? "2px solid #f59e0b"
                                    : "1px solid #9ca3af",
                                cursor: "pointer",
                              }}
                            />
                          )
                        )}
                      </div>
                    </div>

                    <div style={{ flex: 1 }}>
                      <label
                        style={{
                          display: "block",
                          fontSize: "12px",
                          color: "#9ca3af",
                          marginBottom: "4px",
                        }}
                      >
                        Scale: {tileScale}x · Light: {roomLighting}%
                      </label>
                      <input
                        type="range"
                        min="0.6"
                        max="1.6"
                        step="0.2"
                        value={tileScale}
                        onChange={(e) =>
                          setTileScale(parseFloat(e.target.value))
                        }
                        style={{ width: "100%" }}
                      />
                    </div>
                  </div>

                  <button
                    className="add-button full-button"
                    onClick={() => addToCart(activeVisualizerProduct)}
                    style={{ marginTop: "4px", cursor: "pointer" }}
                  >
                    + Add {activeVisualizerProduct.name} (₹
                    {activeVisualizerProduct.price}/sq.ft.) to Enquiry
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* CATEGORIES */}
          <section className="categories">
            <div className="section-heading">
              <p className="eyebrow">EXPLORE MATERIALS</p>
              <h2>Find Your Perfect Surface</h2>
              <p>Discover materials that match your style and space.</p>
            </div>

            <div className="category-grid">
              {[
                ["Tiles", "Modern floors & walls", "tiles-card"],
                ["Granite", "Strength meets elegance", "granite-card"],
                ["Marble", "Natural luxury", "marble-card"],
              ].map((item, index) => (
                <button
                  key={item[0]}
                  className={`category-card ${item[2]}`}
                  onClick={() => {
                    setCategory(item[0]);
                    document.getElementById("products").scrollIntoView();
                  }}
                >
                  <div>
                    <span>0{index + 1}</span>
                    <h3>{item[0]}</h3>
                    <p>{item[1]}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* TILE AREA CALCULATOR */}
          <section
            className="calculator-section"
            style={{
              padding: "60px 20px",
              background: "#f9fafb",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div className="section-heading">
              <p className="eyebrow">SMART TOOLS</p>
              <h2>Tile Area & Requirement Calculator</h2>
              <p>
                Calculate exact square footage and wastage for your room
                instantly.
              </p>
            </div>

            <div
              style={{
                maxWidth: "600px",
                margin: "30px auto 0",
                background: "#fff",
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <form
                onSubmit={calculateArea}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div style={{ display: "flex", gap: "15px" }}>
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      Unit of Measurement
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        background: "#fff",
                      }}
                    >
                      <option value="feet">Feet (ft)</option>
                      <option value="meters">Meters (m)</option>
                    </select>
                  </div>

                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      Room Length ({unit})
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      placeholder={`e.g., 12 ${unit}`}
                      value={roomLength}
                      onChange={(e) => setRoomLength(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                      }}
                    />
                  </div>

                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      Room Width ({unit})
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      placeholder={`e.g., 10 ${unit}`}
                      value={roomWidth}
                      onChange={(e) => setRoomWidth(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="primary-button"
                  style={{
                    width: "100%",
                    textAlign: "center",
                    border: "none",
                    cursor: "pointer",
                    padding: "12px",
                  }}
                >
                  Calculate Area & Requirements 🧮
                </button>
              </form>

              {calculatedArea && (
                <div
                  style={{
                    marginTop: "25px",
                    padding: "20px",
                    background: "#f3f4f6",
                    borderRadius: "8px",
                    textAlign: "center",
                  }}
                >
                  <h3 style={{ marginBottom: "10px", color: "#111" }}>
                    Calculation Results
                  </h3>
                  <p style={{ fontSize: "16px", margin: "5px 0" }}>
                    Net Room Area: <strong>{calculatedArea.netArea} sq. ft.</strong>
                  </p>
                  <p
                    style={{
                      fontSize: "16px",
                      margin: "5px 0",
                      color: "#2563eb",
                    }}
                  >
                    Recommended with 10% Wastage (Cutting/Fitting):{" "}
                    <strong>{calculatedArea.withWastage} sq. ft.</strong>
                  </p>
                  <button
                    className="add-button"
                    style={{ marginTop: "15px", padding: "10px 20px" }}
                    onClick={() => {
                      setEnquiryForm({
                        ...enquiryForm,
                        quantity: `${calculatedArea.withWastage} sq. ft.`,
                      });
                      setShowEnquiryForm(true);
                    }}
                  >
                    Use This Quantity in Enquiry →
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* PRODUCTS */}
          <section className="products-section" id="products">
            <div className="section-heading">
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Popular Products</h2>
              <p>
                Explore our product collection, preview in AR, or view sample QR
                tags.
              </p>
            </div>

            <div className="product-controls">
              <div className="filters">
                {["All", "Tiles", "Granite", "Marble"].map((item) => (
                  <button
                    key={item}
                    className={category === item ? "filter active" : "filter"}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <input
                className="search-box"
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <span className="product-type">{product.type}</span>
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p
                      style={{
                        color: "#6b7280",
                        fontSize: "13px",
                        margin: "4px 0",
                      }}
                    >
                      {product.size} · <strong>{product.finish}</strong>
                    </p>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#4b5563",
                        marginBottom: "10px",
                      }}
                    >
                      📍 {product.application}
                    </p>

                    <div
                      className="product-bottom"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div className="price">
                        ₹{product.price}
                        <small> / sq.ft.</small>
                      </div>

                      <button
                        onClick={() => setQrProduct(product)}
                        title="Show Physical Sample QR Code"
                        style={{
                          background: "#f3f4f6",
                          border: "1px solid #d1d5db",
                          borderRadius: "6px",
                          padding: "4px 8px",
                          fontSize: "12px",
                          cursor: "pointer",
                          fontWeight: "600",
                        }}
                      >
                        📱 Sample QR
                      </button>
                    </div>

                    <div
                      className="product-actions"
                      style={{ marginTop: "10px" }}
                    >
                      <button
                        className="details-button"
                        onClick={() => setSelectedProduct(product)}
                      >
                        View Details
                      </button>

                      <button
                        className="add-button"
                        onClick={() => launchVisualizerWithProduct(product)}
                        style={{ background: "#111827" }}
                      >
                        ✨ Visualize
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="no-products">No products found.</p>
            )}
          </section>

          {/* ABOUT */}
          <section className="about-section" id="about">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80"
                alt="Interior design"
              />
            </div>

            <div className="about-content">
              <p className="eyebrow">ABOUT OUR COLLECTION</p>
              <h2>Quality That Makes Every Space Special.</h2>

              <p>
                Discover beautiful tile, granite and marble collections for
                homes, offices and commercial spaces.
              </p>

              <a href="#contact" className="primary-button">
                Contact Our Shop →
              </a>
            </div>
          </section>

          {/* CONTACT */}
          <section className="contact-section" id="contact">
            <p className="eyebrow">LET'S BUILD SOMETHING BEAUTIFUL</p>
            <h2>Looking for the Perfect Design?</h2>
            <p>Contact us for product details, prices and quotations.</p>

            <a className="primary-button" href="#products">
              Explore Products
            </a>
          </section>
        </>
      )}

      {/* FOOTER */}
      <footer>
        <div className="logo">
          TILE<span>STONE</span>
          <small>PRO</small>
        </div>
        <p>Premium Tiles · Granite · Marble</p>
        <p>© 2026 TileStone Pro</p>
      </footer>

      {/* OPTION B: MOBILE SHOWROOM LIVE CAMERA QR SCANNER MODAL */}
      {showMobileScanner && (
        <div
          className="modal-overlay"
          onClick={() => setShowMobileScanner(false)}
        >
          <div
            className="modal"
            style={{ maxWidth: "460px", textAlign: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setShowMobileScanner(false)}
            >
              ✕
            </button>

            <p className="eyebrow">MOBILE SHOWROOM COMPANION</p>
            <h3 style={{ marginBottom: "8px" }}>Scan Physical Tile Sample</h3>
            <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "14px" }}>
              Point your phone camera at any TileStone Pro sample board QR tag to view live stock, pricing & AR Room Preview.
            </p>

            <div
              style={{
                position: "relative",
                width: "100%",
                height: "220px",
                background: "#111827",
                borderRadius: "12px",
                overflow: "hidden",
                marginBottom: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {cameraError ? (
                <p style={{ color: "#9ca3af", fontSize: "13px", padding: "20px" }}>
                  {cameraError}
                </p>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      width: "150px",
                      height: "150px",
                      border: "3px solid #f59e0b",
                      borderRadius: "12px",
                      boxShadow: "0 0 0 9999px rgba(0,0,0,0.45)",
                    }}
                  />
                </>
              )}
            </div>

            <form
              onSubmit={handleManualScanSubmit}
              style={{ display: "flex", gap: "8px", marginBottom: "14px" }}
            >
              <input
                type="text"
                placeholder="Enter Sample ID (e.g., 1, 2, 3) or Name..."
                value={manualSampleId}
                onChange={(e) => setManualSampleId(e.target.value)}
                style={{
                  flex: 1,
                  padding: "9px 12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  fontSize: "13px",
                }}
              />
              <button
                type="submit"
                className="primary-button"
                style={{ border: "none", padding: "9px 14px", cursor: "pointer" }}
              >
                Lookup
              </button>
            </form>

            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#6b7280",
                  marginBottom: "6px",
                }}
              >
                QUICK TEST SHOWROOM SAMPLES:
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {products.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => simulateQrScan(p)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: "6px",
                      border: "1px solid #d1d5db",
                      background: "#f9fafb",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                  >
                    #{p.id} {p.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.name} />

            <p className="eyebrow">{selectedProduct.type}</p>
            <h2>{selectedProduct.name}</h2>
            <p style={{ margin: "10px 0" }}>{selectedProduct.description}</p>

            <div
              style={{
                background: "#f3f4f6",
                padding: "12px",
                borderRadius: "8px",
                margin: "15px 0",
                fontSize: "14px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <p>
                📐 <strong>Size:</strong> {selectedProduct.size}
              </p>
              <p>
                ✨ <strong>Finish:</strong> {selectedProduct.finish}
              </p>
              <p>
                🏠 <strong>Best For:</strong> {selectedProduct.application}
              </p>
              <p>
                📦 <strong>In Stock:</strong> {selectedProduct.stock} sq. ft.
              </p>
            </div>

            <h3 style={{ marginBottom: "15px" }}>
              ₹{selectedProduct.price} / sq.ft.
            </h3>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="primary-button"
                style={{
                  flex: 1,
                  border: "none",
                  cursor: "pointer",
                  textAlign: "center",
                }}
                onClick={() => launchVisualizerWithProduct(selectedProduct)}
              >
                ✨ Try in Room Visualizer
              </button>

              <button
                className="add-button"
                style={{ flex: 1, cursor: "pointer" }}
                onClick={() => addToCart(selectedProduct)}
              >
                + Add to Enquiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR-CODE PHYSICAL SAMPLE TRACKING MODAL */}
      {qrProduct && (
        <div className="modal-overlay" onClick={() => setQrProduct(null)}>
          <div
            className="modal"
            style={{ maxWidth: "420px", textAlign: "center" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setQrProduct(null)}
            >
              ✕
            </button>

            <p className="eyebrow">SHOWROOM SAMPLE TRACKER</p>
            <h3 style={{ marginBottom: "6px" }}>{qrProduct.name}</h3>
            <p
              style={{
                fontSize: "13px",
                color: "#6b7280",
                marginBottom: "16px",
              }}
            >
              Stick this QR label on the physical sample board in your store.
              Scanning opens live pricing & AR Room Visualizer.
            </p>

            <div
              style={{
                background: "#fff",
                border: "2px dashed #111827",
                borderRadius: "12px",
                padding: "20px",
                display: "inline-block",
                marginBottom: "16px",
              }}
            >
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  `${window.location.origin}/?sample=${qrProduct.id}`
                )}`}
                alt={`QR Code for ${qrProduct.name}`}
                style={{
                  width: "180px",
                  height: "180px",
                  display: "block",
                  margin: "0 auto",
                }}
              />
              <div
                style={{
                  marginTop: "10px",
                  fontSize: "12px",
                  fontWeight: "700",
                  color: "#111",
                }}
              >
                TILESTONE PRO · SAMPLE #{qrProduct.id}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#2563eb",
                  fontWeight: "600",
                }}
              >
                {qrProduct.type} · ₹{qrProduct.price}/sq.ft.
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="primary-button"
                style={{ flex: 1, border: "none", cursor: "pointer" }}
                onClick={() => simulateQrScan(qrProduct)}
              >
                📲 Simulate Customer Scan
              </button>
              <button
                className="secondary-button"
                style={{ flex: 1, cursor: "pointer" }}
                onClick={() => window.print()}
              >
                🖨️ Print Tag
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ENQUIRY CART */}
      {showCart && (
        <div className="modal-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setShowCart(false)}
            >
              ✕
            </button>

            <h2>Your Enquiry Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>₹{item.price} / sq.ft.</p>

                      <div className="quantity-controls">
                        <button onClick={() => decreaseQuantity(item.id)}>
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => increaseQuantity(item.id)}>
                          +
                        </button>

                        <button
                          className="remove-button"
                          onClick={() => removeProduct(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <h3>Estimated Total</h3>
                  <h2>₹{total.toLocaleString("en-IN")}</h2>
                </div>

                <p className="cart-note">
                  This is an estimated amount. Final quotation, quantity and
                  pricing will be confirmed by the shop.
                </p>

                <button
                  className="add-button full-button"
                  onClick={() => {
                    setShowCart(false);
                    setShowEnquiryForm(true);
                  }}
                >
                  Proceed to Enquiry Form
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* CUSTOMER ENQUIRY FORM MODAL */}
      {showEnquiryForm && (
        <div
          className="modal-overlay"
          onClick={() => setShowEnquiryForm(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setShowEnquiryForm(false)}
            >
              ✕
            </button>

            <h2>Customer Quotation Enquiry</h2>
            <p>
              Fill in your details to send your enquiry directly via WhatsApp.
            </p>

            <form
              onSubmit={sendEnquiry}
              style={{
                marginTop: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={enquiryForm.name}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, name: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={enquiryForm.phone}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, phone: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  City *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your city"
                  value={enquiryForm.city}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, city: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Product / Requirements *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Royal Beige Tiles & White Marble"
                  value={enquiryForm.product}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, product: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Estimated Quantity (sq. ft.)
                </label>
                <input
                  type="text"
                  placeholder="e.g., 500 sq. ft."
                  value={enquiryForm.quantity}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, quantity: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  Additional Message
                </label>
                <textarea
                  rows="3"
                  placeholder="Any specific questions or delivery details..."
                  value={enquiryForm.message}
                  onChange={(e) =>
                    setEnquiryForm({ ...enquiryForm, message: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    fontFamily: "inherit",
                  }}
                />
              </div>

              <button
                type="submit"
                className="add-button full-button"
                style={{ marginTop: "10px", cursor: "pointer" }}
              >
                Send Enquiry via WhatsApp 💬
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FEATURE 9: TAX INVOICE MODAL */}
      {showInvoiceModal && activeInvoice && (
        <div
          className="modal-overlay"
          onClick={() => setShowInvoiceModal(false)}
        >
          <div
            className="modal"
            style={{ maxWidth: "600px", padding: "30px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setShowInvoiceModal(false)}
            >
              ✕
            </button>

            <div
              id="printable-invoice"
              style={{ background: "#fff", padding: "20px", color: "#111" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "2px solid #111",
                  paddingBottom: "15px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <h2 style={{ margin: 0, color: "#111" }}>
                    TILE<span style={{ color: "#2563eb" }}>STONE</span> PRO
                  </h2>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#6b7280",
                      margin: "4px 0 0",
                    }}
                  >
                    Premium Tiles, Granite & Marble Retailers
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <h4 style={{ margin: 0 }}>TAX INVOICE</h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#4b5563",
                      margin: "4px 0 0",
                    }}
                  >
                    {activeInvoice.invoiceNo}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#4b5563",
                      margin: "2px 0 0",
                    }}
                  >
                    Date: {activeInvoice.date}
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: "20px", fontSize: "14px" }}>
                <p style={{ margin: "4px 0" }}>
                  <strong>Billed To:</strong> {activeInvoice.customerName}
                </p>
                <p style={{ margin: "4px 0" }}>
                  <strong>Phone:</strong> {activeInvoice.phone}
                </p>
              </div>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: "20px",
                  fontSize: "14px",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#f3f4f6",
                      borderBottom: "1px solid #ccc",
                    }}
                  >
                    <th style={{ padding: "8px", textAlign: "left" }}>
                      Item Description
                    </th>
                    <th style={{ padding: "8px", textAlign: "center" }}>
                      Qty (sq.ft.)
                    </th>
                    <th style={{ padding: "8px", textAlign: "right" }}>
                      Price/sq.ft
                    </th>
                    <th style={{ padding: "8px", textAlign: "right" }}>
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {activeInvoice.items.map((it, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "8px" }}>{it.name}</td>
                      <td style={{ padding: "8px", textAlign: "center" }}>
                        {it.qty}
                      </td>
                      <td style={{ padding: "8px", textAlign: "right" }}>
                        ₹{it.price}
                      </td>
                      <td style={{ padding: "8px", textAlign: "right" }}>
                        ₹{(it.qty * it.price).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div
                style={{
                  textAlign: "right",
                  borderTop: "2px solid #111",
                  paddingTop: "10px",
                  marginBottom: "30px",
                }}
              >
                <h3>
                  Grand Total: ₹
                  {activeInvoice.totalAmount.toLocaleString("en-IN")}
                </h3>
              </div>

              <div
                style={{
                  fontSize: "11px",
                  color: "#6b7280",
                  textAlign: "center",
                  borderTop: "1px dashed #ccc",
                  paddingTop: "15px",
                }}
              >
                <p>
                  Thank you for shopping with TileStone Pro! Goods once sold
                  will not be taken back.
                </p>
              </div>
            </div>

            <button
              className="primary-button full-button"
              style={{ marginTop: "20px", cursor: "pointer" }}
              onClick={() => window.print()}
            >
              Print / Save as PDF 🖨️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
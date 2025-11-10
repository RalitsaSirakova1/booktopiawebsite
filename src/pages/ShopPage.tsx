import { useRef } from "react";
import "../styles/main.css";

const ShopPage = () => {
    // --- Книги ---
    const books = [
        { name: "Harry Potter and the Philosopher’s Stone", price: "$22.99", img: "/photos/book1.jpg" },
        { name: "Life of Pi", price: "$19.99", img: "/photos/book2.jpg" },
        { name: "Beyond Gratitude", price: "$15.99", img: "/photos/book3.jpg" },
        { name: "The Art City", price: "$21.99", img: "/photos/book4.jpg" },
        { name: "History Unfolded", price: "$17.49", img: "/photos/book5.jpg" },
    ];

    // --- Аксесоари ---
    const accessories = [
        { name: "School Backpack", price: "$34.99", img: "/photos/bag.jpg" },
        { name: "Stylish Notebook", price: "$9.99", img: "/photos/notebook.jpg" },
        { name: "Premium Pen Set", price: "$14.49", img: "/photos/pens.jpg" },
        { name: "Highlighter Pack", price: "$7.99", img: "/photos/highlighters.jpg" },
        { name: "Book Light", price: "$12.99", img: "/photos/booklight.jpg" },
    ];

    // --- useRef за контейнерите ---
    const booksRef = useRef<HTMLDivElement | null>(null);
    const accessoriesRef = useRef<HTMLDivElement | null>(null);

    // --- Функция за скрол ---
    const scroll = (
        ref: React.RefObject<HTMLDivElement | null>,
        direction: "left" | "right"
    ) => {
        const container = ref.current;
        if (container) {
            const card = container.querySelector<HTMLDivElement>(".shop-card");
            const cardWidth = card ? card.clientWidth : 280;
            const scrollAmount = direction === "left" ? -cardWidth * 3 : cardWidth * 3;
            container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section className="shop-page">
            {/* --- BOOKS --- */}
            <h2 className="section-title">Our Books</h2>
            <div className="carousel-container">
                <button className="scroll-btn left" onClick={() => scroll(booksRef, "left")}>
                    ‹
                </button>

                <div className="carousel" ref={booksRef}>
                    {books.map((book, i) => (
                        <div className="shop-card" key={`book-${i}`}>
                            <img src={book.img} alt={book.name} />
                            <h3>{book.name}</h3>
                            <p className="price">{book.price}</p>
                            <button className="btn-add">Add to Cart</button>
                        </div>
                    ))}
                </div>

                <button className="scroll-btn right" onClick={() => scroll(booksRef, "right")}>
                    ›
                </button>
            </div>

            {/* --- ACCESSORIES --- */}
            <h2 className="section-title">Accessories</h2>
            <div className="carousel-container">
                <button className="scroll-btn left" onClick={() => scroll(accessoriesRef, "left")}>
                    ‹
                </button>

                <div className="carousel" ref={accessoriesRef}>
                    {accessories.map((item, i) => (
                        <div className="shop-card" key={`acc-${i}`}>
                            <img src={item.img} alt={item.name} />
                            <h3>{item.name}</h3>
                            <p className="price">{item.price}</p>
                            <button className="btn-add">Add to Cart</button>
                        </div>
                    ))}
                </div>

                <button className="scroll-btn right" onClick={() => scroll(accessoriesRef, "right")}>
                    ›
                </button>
            </div>
        </section>
    );
};

export default ShopPage;

"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { CartLine } from "@/lib/site-data";

type CartDrawerProps = {
  open: boolean;
  cart: CartLine[];
  onClose: () => void;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onClear: () => void;
  onPlaceOrder: () => void;
};

type View = "cart" | "form" | "done";

export default function CartDrawer({
  open,
  cart,
  onClose,
  onInc,
  onDec,
  onClear,
  onPlaceOrder,
}: CartDrawerProps) {
  const [view, setView] = useState<View>("cart");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [touched, setTouched] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const total = cart.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);

  // Reset view + form whenever the drawer closes, and focus the close button on open.
  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
      return;
    }
    setView("cart");
    setName("");
    setContact("");
    setNote("");
    setTouched(false);
  }, [open]);

  // Esc closes; lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  function submitOrder(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!name.trim() || !contact.trim()) return;
    onPlaceOrder();
    setView("done");
  }

  const headingId = "ss-cart-title";

  return (
    <>
      <div
        className={"ss-cart-overlay" + (open ? " is-open" : "")}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={"ss-cart" + (open ? " is-open" : "")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="ss-cart__head">
          <div className="ss-cart__title" id={headingId}>
            {view === "cart" && "Your box"}
            {view === "form" && "Your details"}
            {view === "done" && "Order received"}
          </div>
          <button ref={closeRef} className="ss-cart__close" onClick={onClose} aria-label="Close cart">
            <X strokeWidth={1.5} />
          </button>
        </div>

        {view === "cart" &&
          (cart.length === 0 ? (
            <div className="ss-cart__empty">
              <ShoppingBag size={40} strokeWidth={1.2} />
              <p>Your box is empty.</p>
              <span>Add pastries from the portfolio, or price a cake in the calculator.</span>
            </div>
          ) : (
            <>
              <div className="ss-cart__body">
                {cart.map((l) => (
                  <div key={l.id} className="ss-cart-line">
                    {/* eslint-disable-next-line @next/next/no-img-element -- cart thumbnail */}
                    <img className="ss-cart-line__img" src={l.img} alt="" />
                    <div>
                      <div className="ss-cart-line__title">{l.title}</div>
                      {l.detail && <div className="ss-cart-line__detail">{l.detail}</div>}
                      <div className="ss-cart-line__price">${l.unitPrice} each</div>
                      <div className="ss-cart-line__qty">
                        <button onClick={() => onDec(l.id)} aria-label={"Remove one " + l.title}>
                          <Minus size={15} strokeWidth={1.8} />
                        </button>
                        <span aria-live="polite">{l.qty}</span>
                        <button onClick={() => onInc(l.id)} aria-label={"Add one " + l.title}>
                          <Plus size={15} strokeWidth={1.8} />
                        </button>
                      </div>
                    </div>
                    <div className="ss-cart-line__sum">${l.unitPrice * l.qty}</div>
                  </div>
                ))}
                <button className="ss-cart__clear" onClick={onClear}>
                  <Trash2 size={15} strokeWidth={1.6} /> Clear all
                </button>
              </div>
              <div className="ss-cart__foot">
                <div className="ss-cart__total">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
                <button className="ss-btn ss-btn--rose ss-cart__cta" onClick={() => setView("form")}>
                  Place an order
                </button>
              </div>
            </>
          ))}

        {view === "form" && (
          <form className="ss-cart__body ss-cart__form" onSubmit={submitOrder} noValidate>
            <button type="button" className="ss-cart__back" onClick={() => setView("cart")}>
              <ArrowLeft size={16} strokeWidth={1.6} /> Back to box
            </button>

            <div className="ss-field">
              <label className="ss-field__label" htmlFor="ss-cart-name">
                Name
              </label>
              <input
                id="ss-cart-name"
                className="ss-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
              {touched && !name.trim() && <span className="ss-cart__err">Please add your name.</span>}
            </div>

            <div className="ss-field">
              <label className="ss-field__label" htmlFor="ss-cart-contact">
                Phone or email
              </label>
              <input
                id="ss-cart-contact"
                className="ss-input"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="So we can confirm"
              />
              {touched && !contact.trim() && (
                <span className="ss-cart__err">Please add a way to reach you.</span>
              )}
            </div>

            <div className="ss-field">
              <label className="ss-field__label" htmlFor="ss-cart-note">
                Note (optional)
              </label>
              <textarea
                id="ss-cart-note"
                className="ss-input"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Pickup date, allergies, …"
              />
            </div>

            <div className="ss-cart__foot ss-cart__foot--form">
              <div className="ss-cart__total">
                <span>Total</span>
                <span>${total}</span>
              </div>
              <button type="submit" className="ss-btn ss-btn--rose ss-cart__cta">
                Submit order
              </button>
            </div>
          </form>
        )}

        {view === "done" && (
          <div className="ss-cart__empty">
            <span className="ss-cart__check">
              <Check size={30} strokeWidth={2.2} />
            </span>
            <p>Order received!</p>
            <span>
              Thank you{name ? ", " + name : ""}. We&apos;ll confirm within a day.
            </span>
            <button className="ss-btn ss-btn--outline" onClick={onClose} style={{ marginTop: 8 }}>
              Close
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

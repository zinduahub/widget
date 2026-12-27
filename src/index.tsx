"use client";

import { useEffect } from "react";

export interface ZinduaWidgetProps {
  /** Your product slug on Zindua (e.g. "zindua" for https://zinduahub.ke/products/zindua). */
  product: string;
  /** Floating button text. Defaults to "Feedback". */
  label?: string;
  /** Screen corner for the floating trigger button. */
  position?: "bottom-right" | "bottom-left";
  /** Optional signed-in user email to pre-fill feedback submissions. */
  userEmail?: string;
  /** Optional signed-in user display name. */
  userName?: string;
}

export function ZinduaWidget({
  product,
  label = "Feedback",
  position = "bottom-right",
  userEmail,
  userName,
}: ZinduaWidgetProps) {
  useEffect(() => {
    if (!product || typeof document === "undefined") return;
    if (document.querySelector('script[src*="zinduahub.ke/widget.js"]')) return;

    const script = document.createElement("script");
    script.src = "https://zinduahub.ke/widget.js";
    script.async = true;
    script.dataset.product = product;
    script.dataset.label = label;
    script.dataset.position = position;
    if (userEmail) script.dataset.userEmail = userEmail;
    if (userName) script.dataset.userName = userName;
    document.body.appendChild(script);
  }, [product, label, position, userEmail, userName]);

  return null;
}

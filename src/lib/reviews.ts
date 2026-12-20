import { site } from "./site";

// Only add public, customer-approved text after confirming the order privately.
// Keep order references and contact information out of the repository.
interface Review {
  productId: string;
  displayName: string;
  text: string;
  published: string;
}

export const reviews: Review[] = [];

export function feedbackLink(product = "DotCloudShop") {
  const body = [
    "Product: " + product,
    "Order reference (private, for matching only): ",
    "My experience: ",
    "May DotCloudShop publish my review? Yes / No",
    "Public display name if yes: ",
    "Please do not include payment details, passwords or verification codes.",
  ].join("\n");
  return "mailto:" + site.contact.email + "?subject=" + encodeURIComponent("Order feedback") + "&body=" + encodeURIComponent(body);
}

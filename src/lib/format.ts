export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function docTypeLabel(type: string): string {
  switch (type) {
    case "research":
      return "Research";
    case "design-proposal":
      return "Design proposal";
    case "technical-report":
      return "Technical report";
    case "template":
      return "Template";
    case "coursework":
      return "Coursework";
    default:
      return type;
  }
}

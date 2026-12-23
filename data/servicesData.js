import { img } from "./hero";

export const serviceDetails = [
  {
    title: "OTR",
    text: "Over-the-road trucking moves full and partial loads across long distances. We pair your freight with a vetted carrier and manage it until it is delivered.",
    points: [
      "Full truckload and LTL",
      "Dedicated fleet solutions",
      "Dry van, flatbed and refrigerated equipment",
      "Live tracking and proactive updates",
    ],
    image: img("semi,truck", 51, 1200, 900),
    alt: "Semi truck on the road",
  },
  {
    title: "Drayage",
    text: "Short-haul container moves between ports, rail ramps, warehouses and distribution centres. Dependable drayage keeps containers flowing and avoids costly delays.",
    points: [
      "Port and rail ramp pickups",
      "Container and chassis coordination",
      "Same-day and scheduled moves",
      "Help avoiding detention charges",
    ],
    image: img("container,port", 52, 1200, 900),
    alt: "Containers at a port",
  },
  {
    title: "Intermodal",
    text: "Combining rail and road can reduce cost on long lanes. We plan the whole journey so handoffs between rail, truck and terminal stay smooth.",
    points: [
      "Rail plus truck on long lanes",
      "Often lower cost per load",
      "One point of contact end to end",
      "Terminal and ramp coordination",
    ],
    image: img("freight,train", 53, 1200, 900),
    alt: "Freight train carrying containers",
  },
];

export const specialised = [
  "Heavy machinery",
  "Oversized loads",
  "Hazardous materials",
  "Perishables",
  "Cross-border shipments",
  "Customs documentation",
];

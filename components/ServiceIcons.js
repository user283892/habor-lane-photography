import Image from "next/image";

const services = [
  {
    icon: "/images/icons/rings.png",
    title: "Weddings",
    text: "Full-day coverage, from preparations to the last dance.",
  },
  {
    icon: "/images/icons/camera.png",
    title: "Portraits",
    text: "Studio and on-location portraits for people and families.",
  },
  {
    icon: "/images/icons/product.png",
    title: "Products",
    text: "Clean, consistent product images for shops and catalogues.",
  },
  {
    icon: "/images/icons/event.png",
    title: "Events",
    text: "Launches, conferences and private celebrations.",
  },
];

export default function ServiceIcons({ large = false }) {
  const size = large ? 64 : 48;

  return (
    <div className={large ? "services-grid large" : "services-grid"}>
      {services.map((s) => (
        <div key={s.title} className="service">
          <Image src={s.icon} alt="" width={size} height={size} unoptimized />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  );
}

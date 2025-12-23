const images = [
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  "https://images.unsplash.com/photo-1518770660439-4636190af475",
];

export default function PostGrid() {
  return (
    <div className="grid grid-cols-3 gap-[2px] mt-4">
      {images.map((img, index) => (
        <div
          key={index}
          className="aspect-square bg-black overflow-hidden"
        >
          <img
            src={img}
            alt="post"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

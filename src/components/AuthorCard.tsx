type Props = { name: string; image: string; description: string; };
export default function AuthorCard({ name, image, description }: Props) {
  return (
    <article className="border rounded p-3 flex gap-3">
      <img src={image} alt={name} className="w-12 h-12 object-cover rounded" />
      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm opacity-80">{description}</p>
      </div>
    </article>
  );
}

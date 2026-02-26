export default function CategoryHero({ title, description }) {
  return (
    <div>
      <h1 className="cat-title">{title}</h1>
      <p className="cat-sub">{description}</p>
    </div>
  );
}
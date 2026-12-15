export default function FavoritePlanCard({ likedPlan }) {
  const { image, destination, totalCost } = likedPlan;
  return (
    <div className="liked-card">
      <img src={image} alt="image" />
      <h2>{destination}</h2>
      <h3>{`${totalCost} €`}</h3>
    </div>
  );
}

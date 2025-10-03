export default function Avatar({ name, img, size = "md" }) {
  const sizes = {
    sm: "w-8 h-8 text-sm", // 32px
    md: "w-12 h-12 text-base", // 48px
    lg: "w-16 h-16 text-xl", // 64px
  };

  const getInitials = (fullName) => {
    if (!fullName) return "?";
    const parts = fullName.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gray-400 text-white overflow-hidden ${sizes[size]}`}
    >
      {img ? (
        <img src={img} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
}

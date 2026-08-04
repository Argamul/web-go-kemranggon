export default function Card({
  image,
  title,
  description,
  buttonText = "Selengkapnya",
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className="
        group
        bg-white
        rounded-3xl
        overflow-hidden
        border
        border-gray-100

        shadow-lg

        cursor-pointer

        transition-all
        duration-300
        ease-in-out

        hover:-translate-y-2
        hover:shadow-2xl
        hover:border-[#028736]
      "
    >
      {/* Image */}

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            w-full
            h-56
            object-cover

            transition-transform
            duration-500

            group-hover:scale-105
          "
        />
      </div>

      {/* Content */}

      <div className="p-6">

        <h3
          className="
            text-2xl
            font-bold
            text-gray-900

            transition-colors
            duration-300

            group-hover:text-[#028736]
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-4
            text-gray-600
            leading-relaxed
          "
        >
          {description}
        </p>

        <button
          className="
            mt-6

            font-semibold

            text-[#084198]

            transition-all

            group-hover:translate-x-2
          "
        >
          {buttonText} →
        </button>

      </div>
    </div>
  );
}
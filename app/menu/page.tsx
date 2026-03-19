const dishes = [
  {
    id: 1,
    name: "Капучино",
    price: "150₽",
    img: "/img/kapychino.jpg"
  },
  {
    id: 2,
    name: "Латте",
    price: "170₽",
    img: "/img/latte.webp"
  }
];

export default function Menu() {
  return (
    <div className="p-10">

      <h1 className="text-3xl mb-6">Меню</h1>

      <div className="grid grid-cols-2 gap-6">

        {dishes.map((dish) => (
          <div key={dish.id} className="border p-4 rounded">

            {/* КАРТИНКА */}
            <img
              src={dish.img}
              alt={dish.name}
              className="w-full h-100 object-cover"
            />

            <h2 className="text-xl font-bold mt-2">
              {dish.name}
            </h2>

            <p>{dish.price}</p>

          </div>
        ))}

      </div>

    </div>
  );
}
export default function Home() {
  return (
    <div className="text-center p-10">

      <h1 className="text-4xl font-bold mb-4">
        Добро пожаловать в CoffeeHouse
      </h1>

      <p className="mb-6">
        Лучший кофе в городе
      </p>

      <a href="/menu" className="bg-brown-500 text-white px-6 py-3 rounded">
        Перейти в меню
      </a>

      <img src="/img/фон.png" />

    </div>
  );
}
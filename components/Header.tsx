export default function Header() {
    return (
      <header className="bg-black text-white p-4 flex justify-between">
        <h1 className="font-bold text-xl">CoffeeHouse</h1>
  
        <nav className="flex gap-4">
          <a href="/">Главная</a>
          <a href="/menu">Меню</a>
          <a href="/about">О нас</a>
          <a href="/contact">Контакты</a>
        </nav>
      </header>
    );
  }
export default function Contact() {
    return (
      <div className="p-10">
  
        <h1 className="text-3xl mb-4">Где нас найти</h1>
  
        <p>г. Ваш город</p>
        <p>ул. Примерная, 1</p>
  
        <p className="mt-2">Пн-Вс: 8:00 - 22:00</p>
        <p className="mt-2">Тел: +7 999 999 99 99</p>
  
        <div className="mt-6">
          <iframe
            src="https://maps.app.goo.gl/KZCYJtkMZmyVLjaW8"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
  
      </div>
    );
  }
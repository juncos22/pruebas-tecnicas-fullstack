import "./App.css";
import { ItemComponent } from "./components/Item";
import { useItems } from "./hooks/useItems";
import { useSEO } from "./hooks/useSEO";

export type ItemId = `${string}-${string}-${string}-${string}-${string}`;
export interface Item {
  id: ItemId;
  timestamp: Date;
  text: string;
}

// const INITIAL_ITEMS: Item[] = [
//   // {
//   //   id: crypto.randomUUID(),
//   //   timestamp: new Date(),
//   //   text: "Videojuegos 🎮",
//   // },
//   // {
//   //   id: crypto.randomUUID(),
//   //   timestamp: new Date(),
//   //   text: "Libros 📚",
//   // },
//   // {
//   //   id: crypto.randomUUID(),
//   //   timestamp: new Date(),
//   //   text: "Series 📺",
//   // },
//   // {
//   //   id: crypto.randomUUID(),
//   //   timestamp: new Date(),
//   //   text: "Películas 🎬",
//   // },
// ];

function App() {
  const { items, addItem, removeItem } = useItems();
  useSEO({
    title: `[${items.length}] - Prueba técnica de React`,
    description: "Añadir/Eliminar Elementos de una Lista",
  });
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { elements } = e.currentTarget;
    const input = elements.namedItem("item");
    const isInput = input instanceof HTMLInputElement;
    if (!isInput || input === null) return;
    addItem(input.value);
    input.value = "";
  };
  const createHandleRemoveItem = (id: ItemId) => () => removeItem(id);
  return (
    <main>
      <aside>
        <h1>Prueba Técnica React - Nivel Junior/Trainee</h1>
        <h2>Añadir y Eliminar Elementos en una Lista</h2>
        <form onSubmit={handleSubmit} aria-label="Añadir elementos a la lista">
          <label>
            Elemento a introducir:
            <input
              type="text"
              name="item"
              placeholder="Ej: Ir a comprar el pan"
              required
            />
          </label>
          <button type="submit">Añadir elemento</button>
        </form>
      </aside>
      <section>
        <h2>Lista de Elementos</h2>
        {items.length === 0 ? (
          <p>
            <strong>No hay elementos</strong>
          </p>
        ) : (
          <ul>
            {items.map((item) => (
              <ItemComponent
                item={item}
                onDeleteItem={createHandleRemoveItem(item.id)}
                key={item.id}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;

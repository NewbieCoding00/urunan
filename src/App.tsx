import { useState } from "react";
import { PersonForm } from "./components/PersonForm";
import type { Person } from "./types";
import { PersonList } from "./components/PersonList";

function App() {
  const [people, setPeople] = useState<Person[]>([]);

  function handleAddPerson(name: string) {
    const newPerson: Person = { id: crypto.randomUUID(), name };
    setPeople([...people, newPerson]);
  }
  return (
    <>
      <h1>Urunan</h1>
      <PersonForm onAdd={handleAddPerson} />

      <PersonList people={people} />
    </>
  );
}

export default App;
